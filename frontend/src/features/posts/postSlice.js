import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import postService from "../posts/postService";

const initialState = {
  posts: [],
  post: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};

// Helper to safely get token
const getToken = (thunkAPI) => thunkAPI.getState().auth.user?.token;

// CREATE POST (needs login)
export const createPost = createAsyncThunk(
  "posts/create",
  async (postData, thunkAPI) => {
    try {
      const token = getToken(thunkAPI);
      if (!token) return thunkAPI.rejectWithValue("Not authorized");

      return await postService.createPost(postData, token);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// PUBLIC: Get all posts
export const getAllPosts = createAsyncThunk(
  "posts/getAll",
  async (_, thunkAPI) => {
    try {
      return await postService.getAllPosts();
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// PRIVATE: My posts
export const getMyPosts = createAsyncThunk(
  "posts/getMy",
  async (_, thunkAPI) => {
    try {
      const token = getToken(thunkAPI);
      if (!token) return thunkAPI.rejectWithValue("Not authorized");

      return await postService.getMyPosts(token);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// PUBLIC: Get single post
export const getPostById = createAsyncThunk(
  "posts/getPostById",
  async (id, thunkAPI) => {
    try {
      return await postService.getPostById(id);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// EDIT POST
export const editPost = createAsyncThunk(
  "posts/edit",
  async ({ id, postData }, thunkAPI) => {
    try {
      const token = getToken(thunkAPI);
      if (!token) return thunkAPI.rejectWithValue("Not authorized");

      return await postService.editPost(id, postData, token);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// LIKE/UNLIKE
export const toggleLike = createAsyncThunk(
  "posts/toggleLike",
  async (id, thunkAPI) => {
    try {
      const token = getToken(thunkAPI);
      if (!token) return thunkAPI.rejectWithValue("Not authorized");

      return await postService.toggleLike(id, token);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);
//Comment section
export const addComment = createAsyncThunk(
  "posts/addComment",
  async ({ postId, text }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.user.token;
      return await postService.addComment(postId, text, token);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// DELETE POST
export const deletePost = createAsyncThunk(
  "posts/delete",
  async (id, thunkAPI) => {
    try {
      const token = getToken(thunkAPI);
      if (!token) return thunkAPI.rejectWithValue("Not authorized");

      return await postService.deletePost(id, token);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    reset: (state) => {
      state.posts = [];
      state.post = null;
      state.isError = false;
      state.isSuccess = false;
      state.isLoading = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPost.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.posts.push(action.payload);
      })
      .addCase(createPost.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getMyPosts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMyPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        // state.posts = action.payload.data;  //if you assign posts to data in backend controller data :posts
        state.posts = action.payload;
      })
      .addCase(getMyPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getAllPosts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        // state.posts = action.payload.data;  //if you assign posts to data in backend controller data :posts
        state.posts = action.payload;
      })
      .addCase(getAllPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getPostById.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(getPostById.fulfilled, (state, action) => {
        state.isLoading = false;
        // state.isSuccess = true;
        state.post = action.payload; // <-- single post stored here
      })

      .addCase(getPostById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deletePost.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        // Remove deleted post from posts array
        state.posts = state.posts.filter((p) => p._id !== action.payload.id);
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(editPost.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(editPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        // 🔥 Update the post inside posts[] list
        state.posts = state.posts.map((post) =>
          post._id === action.payload._id ? action.payload : post
        );

        // 🔥 Also update the single post (if user is on SinglePost page)
        state.post = action.payload;
      })

      .addCase(editPost.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        // Update comments in posts array
        const post = state.posts.find((p) => p._id === action.meta.arg.postId);
        if (post) {
          post.comments = action.payload;
        }

        // ALSO update state.post if viewing single post
        if (state.post && state.post._id === action.meta.arg.postId) {
          state.post.comments = action.payload;
        }
      })

      .addCase(toggleLike.fulfilled, (state, action) => {
        const updatedPost = action.payload; // full post returned from backend

        // replace the post in Redux list
        state.posts = state.posts.map((post) =>
          post._id === updatedPost._id ? updatedPost : post
        );
      });
  },
});

export const { reset } = postSlice.actions;
export default postSlice.reducer;
