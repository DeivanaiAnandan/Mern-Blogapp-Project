import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import Post from "../models/postModel.js";
import errorHandler from "../middleware/errorMiddleware.js";
import expressAsyncHandler from "express-async-handler";
import User from "../models/userModel.js";

//@desc GET all posts
//@router GET /api/posts
//@access public
export const getAllPosts = expressAsyncHandler(async (req, res, next) => {
  try {
    // Public: return all posts
    const posts = await Post.find().sort({ createdAt: -1 });

    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
});

//@desc GET all posts
//@router GET /api/posts
//@access public
export const getMyPosts = expressAsyncHandler(async (req, res, next) => {
  // res.send('GET POSTS')
  try {
    const posts = await Post.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    // return res.status(200).json({
    //   success: true,
    //   count: posts.length,
    //   data: posts,
    // });
    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: `Server Error`,
    });
  }
});

//@desc Add a post
//@router POST /api/posts
//@access public

export const addPost = expressAsyncHandler(async (req, res, next) => {
  console.log("Cloudinary KEY:", process.env.CLOUDINARY_API_KEY);
  console.log("Cloudinary NAME:", process.env.CLOUDINARY_CLOUD_NAME);
  console.log("Cloudinary SECRET:", process.env.CLOUDINARY_API_SECRET);
  try {
    const { title, content, category } = req.body;

    // Validate fields
    if (!title || !content || !category) {
      return res.status(400).json({
        success: false,
        error: "Please add all the fields",
      });
    }

    let image = { url: "", public_id: "" };

    // ⭐ Upload to Cloudinary if an image exists
    if (req.file && req.file.buffer) {
      // Wrap Cloudinary upload_stream in a Promise
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "blogapp" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      });

      image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    // Create the post
    const post = await Post.create({
      title,
      content,
      category,
      user: req.user.id,
      image,
    });

    return res.status(201).json(post);
  } catch (error) {
    console.error("🔥 ADD POST ERROR:", error);
    next(error);
  }
});

// export const addPost = expressAsyncHandler(async (req, res, next) => {
//   // res.send('ADD A POST')
//   try {
//      const { todo, date, completed } = req.body;
//      if(!req.body){
//         return res.status(400).json({
//         success: false,
//         error: "",
//       });
//      }

//     const { title, content, category } = req.body;
//     if (!title || !content || !category) {
//       return res.status(400).json({
//         success: false,
//         error: "Please add all the fields",
//       });
//     }
//     // ⭐ If Multer uploaded an image
//     let image = null;
//     if (req.file) {
//       image = `/uploads/${req.file.filename}`; // Public URL path
//     }

//     const post = await Post.create({
//       ...req.body,
//       image,
//       category,
//       user: req.user.id,
//     });
//     // return res.status(200).json({
//     //   success: true,
//     //   data: post,
//     // });
//     return res.status(200).json(post);
//   } catch (error) {
//     // return res.status(500).json({
//     //     success:false,
//     //     error: `Server Error`
//     // })
//     next(error);
//   }
// });
//@desc Update a post
//@router PUT /api/posts/:id
//@access public
export const editPost = expressAsyncHandler(async (req, res, next) => {
  try {
    // 1️⃣ Find post first
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      });
    }

    // 2️⃣ Check user exists
    if (!req.user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    // 3️⃣ Check ownership
    if (post.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "User not Authorized",
      });
    }

    // 4️⃣ Validate body
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        error: "No fields provided for update",
      });
    }
    // 4️⃣ Prepare update object
    const updatedData = {
      title: req.body.title || post.title,
      content: req.body.content || post.content,
      category: req.body.category || post.category,
    };
    // ⭐ If new image uploaded → upload to Cloudinary
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "blogapp" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      });

      updatedData.image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }
    // // ⭐ 5️⃣ If new image uploaded → update image field
    // if (req.file) {
    //   updatedData.image = `/uploads/${req.file.filename}`;
    // }
    // 5️⃣ Update post
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true, runValidators: true }
    );

    // 6️⃣ Send response
    // return res.status(200).json({
    //   success: true,
    //   message: "Post updated",
    //   data: updatedPost,
    // });
    return res.status(200).json(updatedPost);
  } catch (error) {
    next(error);
  }
});

// export const editPost = expressAsyncHandler(async (req, res, next) => {
//   // res.send('UPDATE A POST')
//   try {
//     //check for user
//     if (!req.user) {
//       res.status(401).json({
//         message: "User not found",
//       });
//     }
//     //Check if the logged user matches the post user
//     if (post.user.toString() !== req.user.id) {
//       res.status(401).json({
//         message: "User not Authorized",
//       });
//     }

//     const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });
//     //check for wrong object_id
//     if (!post) {
//       return res.status(404).json({
//         success: false,
//         error: "Post not found",
//       });
//     } //
//     //If entire json data(body) is missing
//     if (!req.body) {
//       return res.status(400).json({
//         success: false,
//         error: "Body is missing",
//       });
//     }
//     //If empty {} is given
//     if (Object.keys(req.body).length === 0) {
//       return res.status(400).json({
//         success: false,
//         error: "No fields provided for update",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: `Post updated`,
//       data: post, //shows nothing to show since it is deleted
//     });
//   } catch (error) {
//     // return res.status(400).json({
//     //     success:false,
//     //     error:'Server Error'
//     // })
//     next(error);
//   }
// });
//@desc Get a single post
//@route GET /api/posts/:id
//@access private
export const getPostById = expressAsyncHandler(async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      });
    }

    // Check if logged-in user owns this post
    // if (post.user.toString() !== req.user.id) {
    //   return res.status(401).json({
    //     success: false,
    //     error: "User not authorized",
    //   });
    // }

    return res.status(200).json(post);
  } catch (error) {
    next(error);
  }
});

export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const userId = req.user.id;

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Toggle like
    if (post.likes.includes(userId)) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
    }

    const updatedPost = await post.save();

    // RETURN FULL UPDATED POST 🔥
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Add comment to post
// @route   POST /api/posts/:id/comment
// @access  Private
export const addComment = expressAsyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (!req.body.text) {
    res.status(400);
    throw new Error("Comment text is required");
  }

  const comment = {
    user: req.user.id,
    text: req.body.text,
  };

  post.comments.push(comment);
  await post.save();

  // Populate user info for comments (just name)
  await post.populate("comments.user", "name");

  res.status(201).json(post.comments);
});

//@desc DELETE a post
//@router DELETE /api/posts/:id
//@access public
export const deletePost = expressAsyncHandler(async (req, res, next) => {
  // res.send('DELETE A POST')
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      });
    }

    //check for user
    if (!req.user) {
      res.status(401).json({
        message: "User not found",
      });
    }
    //Check if the logged user matches the post user
    if (post.user.toString() !== req.user.id) {
      res.status(401).json({
        message: "User not Authorized",
      });
    }

    await post.deleteOne();
    // return res.status(200).json({
    //   success: true,
    //   message: `Post deleted`,
    //   data: {}, //shows nothing to show since it is deleted
    // });
    return res.status(200).json({});
  } catch (error) {
    // return res.status(400).json({
    //     success:false,
    //     error:'Server Error'
    // })
    next(error);
  }
});
