interface PaginationProps {
  page: number;        // página actual (0-based)
  totalPages: number;  // total de páginas
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) => {

  if (totalPages <= 1) return null;

  const isFirst = page === 0;
  const isLast = page === totalPages - 1;

  return (
    <nav className="d-flex justify-content-center mt-4">
      <ul className="pagination pagination-sm">

        <li className={`page-item ${isFirst ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(page - 1)}
            disabled={isFirst}
          >
            Anterior
          </button>
        </li>

        {Array.from({ length: totalPages }).map((_, index) => (
          <li
            key={index}
            className={`page-item ${index === page ? "active" : ""}`}
          >
            <button
              className="page-link"
              onClick={() => onPageChange(index)}
            >
              {index + 1}
            </button>
          </li>
        ))}

        <li className={`page-item ${isLast ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(page + 1)}
            disabled={isLast}
          >
            Siguiente
          </button>
        </li>

      </ul>
    </nav>
  );
};