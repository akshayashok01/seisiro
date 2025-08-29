import React from "react";

type Props = {
  totalPages: number;
  currentPage: number;
  onPageChange: (p: number) => void;
};

function buildPages(total: number, current: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | "ellipsis")[] = [];
  pages.push(1);

  // show left ellipsis
  if (current > 3) {
    pages.push("ellipsis");
  }

  // middle block
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  // show right ellipsis
  if (current < total - 2) {
    pages.push("ellipsis");
  }

  pages.push(total);
  return pages;
}

export default function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: Props) {
  if (totalPages <= 1) return null;

  const pages = buildPages(totalPages, currentPage);

  const goToPage = (p: number) => {
    if (p < 1 || p > totalPages) return;
    onPageChange(p);
  };

  return (
    <nav aria-label="Users pagination">
      <ul className="pagination justify-content-center">
        {/* First Page */}
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => goToPage(1)}>
            &lt;&lt;
          </button>
        </li>

        {/* Previous Page */}
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => goToPage(currentPage - 1)}
          >
            &lt;
          </button>
        </li>

        {/* Page Numbers */}
        {pages.map((p, idx) =>
          p === "ellipsis" ? (
            <li key={`e-${idx}`} className="page-item disabled">
              <span className="page-link">…</span>
            </li>
          ) : (
            <li
              key={p}
              className={`page-item ${p === currentPage ? "active" : ""}`}
            >
              <button className="page-link" onClick={() => goToPage(p)}>
                {p}
              </button>
            </li>
          )
        )}

        {/* Next Page */}
        <li
          className={`page-item ${
            currentPage === totalPages ? "disabled" : ""
          }`}
        >
          <button
            className="page-link"
            onClick={() => goToPage(currentPage + 1)}
          >
            &gt;
          </button>
        </li>

        {/* Last Page */}
        <li
          className={`page-item ${
            currentPage === totalPages ? "disabled" : ""
          }`}
        >
          <button className="page-link" onClick={() => goToPage(totalPages)}>
            &gt;&gt;
          </button>
        </li>
      </ul>
    </nav>
  );
}
