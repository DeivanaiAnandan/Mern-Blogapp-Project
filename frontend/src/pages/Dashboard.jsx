import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import PostForm from "../components/PostForm";
import { getMyPosts, reset, getAllPosts } from "../features/posts/postSlice";
import Spinner from "../components/Spinner";
import PostItem from "../components/PostItem";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";


function Dashboard() {
  const [showForm, setShowForm] = useState(false);
  const [showOthers, setShowOthers] = useState(false); // Toggle for other posts
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const postsPerPage = 4;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { posts, isError, message, isLoading } = useSelector(
    (state) => state.posts
  );

  // Filter my posts OR others posts
  const filteredByOwner = showOthers
    ? posts.filter((post) => post.user !== user?._id) // others' posts
    : posts.filter((post) => post.user === user?._id); // my posts

  // Apply search & category filters
  const filteredPosts = filteredByOwner.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // reset to first page
  };

  const handleTogglePosts = () => {
    setShowOthers((prev) => !prev);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
    dispatch(getAllPosts()); // fetch all posts, filter in frontend

    return () => {
      dispatch(reset());
    };
  }, [user, navigate, dispatch]);

  if (isLoading) return <Spinner />;

  return (
    <>
      <section className="heading">
        <h1>Welcome {user && user.name}</h1>
        <p>{showOthers ? "Other Users' Posts" : "My Posts"}</p>
      </section>

      <section className="d-flex justify-content-between align-items-center mb-3">
        <button
          className="btn "
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? "Close Form" : "Create Post"}
        </button>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
        />
        <select
          className="form-control"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ maxWidth: "200px" }}
        >
          <option value="">All Categories</option>
          <option value="Travel">Travel</option>
          <option value="Food">Food</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Technology">Technology</option>
          <option value="Others">Others</option>
        </select>

        <button className="btn ms-2" onClick={handleTogglePosts}>
          {showOthers ? "My Posts" : "Other's Posts"}
        </button>
      </section>

      {showForm && <PostForm />}

      <section className="content">
        {isLoading ? (
          <Spinner />
        ) : currentPosts.length > 0 ? (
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
                postUserId={post.user}
              />
            ))}
          </div>
        ) : (
          <h3>No posts found</h3>
        )}
      </section>

      {totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
        />
      )}
    </>
  );
}

export default Dashboard;
