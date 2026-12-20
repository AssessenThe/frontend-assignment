import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
export default function Pagination({
  page,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}) {
  if (!totalItems) return null;
  let nums = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1,
  );
  let sequence = nums.reduce((a, n, i) => {
    if (i && n - nums[i - 1] > 1) a.push(`gap-${n}`);
    a.push(n);
    return a;
  }, []);
  return (
    <nav className="pagination" aria-label="Pagination">
      <div className="pagination-info">
        <span>
          {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, totalItems)} of{" "}
          {totalItems}
        </span>
        <label>
          Rows{" "}
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            {[10, 20, 50].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="pagination-controls">
        <button
          className="page-arrow"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft size={15} />
        </button>
        {sequence.map((n) =>
          typeof n === "string" ? (
            <span className="page-ellipsis" key={n}>
              …
            </span>
          ) : (
            <button
              key={n}
              className={`page-number ${page === n ? "current" : ""}`}
              aria-current={page === n ? "page" : undefined}
              onClick={() => onPageChange(n)}
            >
              {n}
            </button>
          ),
        )}
        <button
          className="page-arrow"
          aria-label="Next page"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </nav>
  );
}
