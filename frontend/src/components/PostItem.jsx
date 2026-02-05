import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleLike } from "../features/posts/postSlice";

function PostItem({ id, title, content, image, category, likes, postUserId }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const isLiked = likes?.includes(user?._id);

  // Normalize postUserId (string or object)
  const ownerId = typeof postUserId === "object" ? postUserId._id : postUserId;

  const handleLike = () => {
    dispatch(toggleLike(id));
  };

  const safeContent = content ? String(content) : "";
  const preview =
    safeContent.length > 100
      ? safeContent.substring(0, 100) + "..."
      : safeContent;
  console.log("POST IMAGE:", image); // ✅ HERE
  return (
    <div className="card p-3 mb-3 d-flex flex-column h-100">
      <h4>{title || "Untitled Post"}</h4>

      {image && (
        <img
          src={typeof image === "string" ? image : image.url}
          alt="Post"
          style={{
            width: "150px",
            height: "150px",
            margin: "0 auto 10px",
            borderRadius: "8px",
          }}
        />
      )}
      {/* {image && (
        <img
          src={image}
          alt="Post"
          style={{
            width: "150px",
            height: "150px",
            margin: "0 auto 10px",
            borderRadius: "8px",
          }}
        />
      )} */}
      <p>Category: {category}</p>
      <p className="preview-text flex-grow-1">{preview}</p>
      {/* ❤️ Like Button */}
      {user && user._id !== ownerId ? (
        <button
          className="btn btn-light mt-2"
          onClick={handleLike}
          style={{
            fontSize: "20px",
            border: "none",
            background: "transparent",
            cursor: "pointer",
          }}
        >
          {isLiked ? "❤️" : "🤍"} {likes?.length || 0}
        </button>
      ) : (
        <button
          className="btn btn-light mt-2 like-btn-disabled"
          disabled
          style={{
            fontSize: "20px",
            border: "none",
            background: "transparent",
          }}
        >
          🤍 {likes?.length || 0}
        </button>
      )}
      <Link to={`/post/${id.toString()}`} className="btn btn-sm mt-auto">
        Read More
      </Link>
      {/* <Link to={`/post/${id}`} className="btn btn-sm mt-auto">
        Read More
      </Link> */}
    </div>
  );
}

export default PostItem;
