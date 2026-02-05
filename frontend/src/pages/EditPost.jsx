import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { editPost } from "../features/posts/postSlice";
import { getPostById, reset } from "../features/posts/postSlice";

function EditPost() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { post, isLoading, isSuccess } = useSelector((state) => state.posts);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "",
  });
  const { title, content, category } = formData;

  // Fetch post details
  useEffect(() => {
    dispatch(reset());
    dispatch(getPostById(id));
  }, [dispatch, id]);

  // Once post loads → fill form
  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title,
        content: post.content,
        category: post.category,
      });
    }
  }, [post]);

  useEffect(() => {
    if (isSuccess) {
      navigate(`/post/${id}`);
      dispatch(reset());
    }
  }, [isSuccess, navigate, id]);

  const onSubmit = (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("title", formData.title);
    fd.append("content", formData.content);
    fd.append("category", formData.category);

    // ✅ Only append image if user selected a new one
    if (formData.image && formData.image instanceof File) {
      fd.append("image", formData.image);
    }
    // // Only append image if user selected a new one
    // if (formData.image) {
    //   fd.append("image", formData.image);
    // }

    dispatch(editPost({ id, postData: fd }));
  };

  const onChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const onImageChange = (e) =>
    setFormData({
      ...formData,
      image: e.target.files[0], // store file object
    });

  return (
    <>
      <section className="form">
        <h2>Edit Post</h2>
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={onChange}
            ></input>
          </div>
          <div className="form-group">
            <label htmlFor="image">Image</label>
            <input
              type="file"
              id="image"
              name="image"
              onChange={onImageChange}
            />
          </div>
          <div className="form-group">
            <select
              className="form-control mb-3"
              id="category"
              name="category"
              value={category}
              onChange={onChange}
            >
              <option value="">Select Category</option>
              <option value="Travel">Travel</option>
              <option value="Food">Food</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Technology">Technology</option>
              <option value="Others">Others</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              value={content}
              onChange={onChange}
            ></textarea>
          </div>
          <div className="form-group">
            <button className="btn btn-block" type="submit">
              Submit
            </button>
          </div>
        </form>
      </section>
    </>
  );
}

export default EditPost;
