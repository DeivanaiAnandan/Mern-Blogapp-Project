import React from "react";

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <input
      type="text"
      className="form-control"
      placeholder="Search posts..."
      value={searchTerm}
      onChange={onSearchChange}
      style={{ maxWidth: "250px" }}
    />
  );
}

export default SearchBar;

