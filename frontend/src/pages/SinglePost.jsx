import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  getPostById,
  toggleLike,
  deletePost,
  addComment,
} from "../features/posts/postSlice";
import Spinner from "../components/Spinner";

import { useNavigate } from "react-router-dom";

function SinglePost() {
  const [commentText, setCommentText] = useState("");
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);
  const { post, isLoading } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPostById(id));
  }, [dispatch, id]);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      dispatch(deletePost(id));
      // navigate("/"); // redirect after delete
      navigate(user ? "/dashboard" : "/");
    }
  };
  const handleComment = () => {
    if (commentText.trim() === "") return;

    dispatch(addComment({ postId: id, text: commentText }));
    setCommentText("");

    // Re-fetch the post to get updated comments
    dispatch(getPostById(id));
  };

  if (isLoading || !post) {
    return <Spinner />;
  }

  return (
    <div className="container mt-4">
      {/* Title and buttons inline */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>{post.title}</h2>

        <div className="d-flex gap-2">
          {/* ✔ Show Edit/Delete only when user is logged in */}
          {user && post.user === user._id && (
            <>
              <button
                className="btn"
                onClick={() => navigate(`/posts/${id}/edit`)}
              >
                Edit Post
              </button>

              <button className="btn" onClick={handleDelete}>
                Delete Post
              </button>
            </>
          )}

          <button
            className="btn"
            onClick={() => navigate(user ? "/dashboard" : "/")}
          >
            Go Back
          </button>
        </div>
      </div>
      {post.image?.url && (
        <img
          src={post.image.url}
          alt="Post"
          style={{ width: "600px", marginTop: "20px", borderRadius: "8px" }}
        />
      )}
      {/* {post.image && (
        <img
          src={post.image}
          alt="Post"
          style={{ width: "600px", marginTop: "20px", borderRadius: "8px" }}
        />
      )} */}
      <p>Category: {post.category}</p>
      <p className="mt-3 preview-text">{post.content}</p>

      <p style={{ textAlign: "left" }} className="text-muted mt-4">
        Posted On: {new Date(post.createdAt).toLocaleString()}
      </p>
      <button className="btn " onClick={() => dispatch(toggleLike(id))}>
        ❤️ {post.likes?.length || 0}
      </button>
      {user && (
        <div className="mt-2">
          <input
            type="text"
            className="form-control"
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button className="btn mt-1" onClick={handleComment}>
            Comment
          </button>
        </div>
      )}
      {post.comments?.length > 0 && (
        <div className="mt-3">
          <h6>
            <b>Comments</b>
          </h6>
          {post.comments
            .slice() // make a shallow copy
            .reverse() // show newest comment first
            .map((c) => (
              <div key={c._id} className="border rounded p-2 mb-2">
                <strong>{c.user?.name || "User"}</strong>
                <p className="m-0">{c.text}</p>
                <small className="text-muted">
                  {new Date(c.createdAt).toLocaleString()}
                </small>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default SinglePost;
