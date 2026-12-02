const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) {
    pages.push("...");
  }

  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }

  if (right < totalPages - 1) {
    pages.push("...");
  }

  pages.push(totalPages);
  return pages;
};

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label="Пагинация фильмов">
      <button
        type="button"
        className="pagination-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange?.(currentPage - 1)}
      >
        Назад
      </button>

      {pages.map((item, index) =>
        item === "..." ? (
          <span key={`dots-${index}`} className="pagination-dots">
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={`pagination-btn ${item === currentPage ? "active" : ""}`}
            aria-current={item === currentPage ? "page" : undefined}
            onClick={() => onPageChange?.(item)}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className="pagination-btn"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
      >
        Вперёд
      </button>
    </nav>
  );
};

export default Pagination;
