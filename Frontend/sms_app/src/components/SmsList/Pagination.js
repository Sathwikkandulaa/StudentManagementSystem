import React from "react";

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "20px", marginLeft: "550px" }}>
      <nav>
        <ul className="pagination">
          <li className={`page-item${currentPage === 1 ? " disabled" : ""}`}>
            <button className="page-link" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
              Prev
          </button>
        </li>
        {[...Array(totalPages)].map((_, idx) => (
          <li key={idx + 1} className={`page-item${currentPage === idx + 1 ? " active" : ""}`}>
            <button className="page-link" onClick={() => onPageChange(idx + 1)}>
              {idx + 1}
            </button>
          </li>
        ))}
        <li className={`page-item${currentPage === totalPages ? " disabled" : ""}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
            Next
          </button>
        </li>
      </ul>
    </nav>
    </div>
  );
};

export default Pagination;