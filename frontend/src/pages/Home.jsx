import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllPosts } from "../features/posts/postSlice";
import PostItem from "../components/PostItem";
import Pagination from "../components/Pagination";
const postsPerPage = 4;

const Home = () => {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const { posts, isLoading, isError, message } = useSelector(
    (state) => state.posts
  );
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  useEffect(() => {
    dispatch(getAllPosts()); // Public route — no token needed
  }, [dispatch]);
  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <p className="text-danger">{message}</p>;
  return (
    <>
      <section className="heading">
        <h1>Welcome Guest</h1>
        <p>Enjoy all Posts</p>
      </section>

      <div className="posts-container">
        {isLoading && <p>Loading...</p>}
        <div className="posts">
          {currentPosts.map((post) => (
            <PostItem
              key={post._id}
              id={post._id}
              title={post.title}
              content={post.content}
              image={post.image}
              category={post.category}
              likes={post.likes}
            />
          ))}
        </div>
      </div>
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        handlePageChange={handlePageChange}
      />
    </>
  );
};

export default Home;
