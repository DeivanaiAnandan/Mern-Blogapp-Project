import express, { Router } from "express";
import {
  getMyPosts,
  getAllPosts,
  addPost,
  editPost,
  deletePost,
  getPostById,
  toggleLike,
  addComment,
} from "../controller/postController.js";
const router = express.Router();
import upload from "../middleware/uploads.js";
import { protect } from "../middleware/authMiddleware.js";

// router.get('/',(req,res)=>{
//     res.send('Hello from router')
// })
router
  .route("/")
  .get(getAllPosts)
  .get(protect, getMyPosts)
  .post(protect, upload.single("image"), addPost);
router
  .route("/:id")
  .get(getPostById)
  .put(protect, upload.single("image"), editPost)
  .delete(protect, deletePost);
router.put("/:id/like", protect, toggleLike);
router.post("/:id/comment", protect, addComment);
export default router;
