import React from "react";
import "./Card.css";

const Pagination = ({ page, onPageChange }) => {
  const pages = [];
  for (let i = 1; i <= page; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      {pages.map((num) => (
        <button
          key={num}
          className="page-btn"
          onClick={() => onPageChange(num)}
        >
          {num}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
