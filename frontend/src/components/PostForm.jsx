import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPost } from "../features/posts/postSlice";

function PostForm() {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    image: null,
    category: "",
  });

  const { title, content, category } = formData;

  const onSubmit = (e) => {
    e.preventDefault();

    // Create a FormData object
    const fd = new FormData();
    fd.append("title", formData.title);
    fd.append("content", formData.content);
    fd.append("category", formData.category);

    // Only append the image if it exists
    if (formData.image) {
      fd.append("image", formData.image);
    }

    // Dispatch the createPost action with FormData
    dispatch(createPost(fd));

    // Reset the form
    setFormData({
      title: "",
      content: "",
      image: null,
      category: "", // reset image as well
    });
  };

  // const onSubmit = (e) => {
  //   e.preventDefault();
  //   // console.log(formData);
  //   dispatch(createPost(formData));

  //   setFormData({
  //     title: "",
  //     content: "",
  //   });
  // };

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
              placeholder="Enter content"
            />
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
export default PostForm;
