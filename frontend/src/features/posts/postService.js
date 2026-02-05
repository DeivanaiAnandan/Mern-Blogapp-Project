import axios from "axios";
const API_URL = "/api/posts/";

//create a post
//need to send the data so three arguments in axios.post(API_URL, postData, config)
//config as the user is also sent (protected route)
const createPost = async (postData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  };
  const response = await axios.post(API_URL, postData, config);
  return response.data;
};

//Get All posts
//no need for config as we are sending it for public
const getAllPosts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
//Get My posts
//no need send any data here so only two arguments in axios.get(API_URL, config)
//config as the user is also sent (protected route)
const getMyPosts = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(API_URL, config);
  return response.data;
};

// ⭐ GET SINGLE POST BY ID — NEW
const getPostById = async (id) => {
  // const config = {
  //   headers: {
  //     Authorization: `Bearer ${token}`,
  //   },
  // };

  const response = await axios.get(API_URL + id);
  return response.data;
};
//edit Post
const editPost = async (id, postData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  };
  const response = await axios.put(API_URL + id, postData, config);
  return response.data;
};
//toggle like
const toggleLike = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(API_URL + id + "/like", null, config);
  return response.data;
};
// Add comment to post
const addComment = async (postId, text, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.post(
    `/api/posts/${postId}/comment`,
    { text },
    config
  );

  return response.data;
};


// DELETE POST
const deletePost = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.delete(API_URL + id, config);
  return response.data; // backend returns { id: deletedPostId }
};

const postService = {
  createPost,
  getAllPosts,
  getMyPosts,
  getPostById,
  deletePost,
  editPost,
  toggleLike,
  addComment
};

export default postService;
