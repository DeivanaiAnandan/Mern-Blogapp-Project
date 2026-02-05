// src/components/Pagination.jsx
function Pagination({ totalPages, currentPage, handlePageChange }) {
  return (
    <nav className="mt-3">
      <ul className="pagination">
        {[...Array(totalPages)].map((_, index) => (
          <li
            key={index}
            className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
          >
            <button
              className="btn page-link"
              onClick={() => handlePageChange(index + 1)}
            >
              {index + 1}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Pagination;
