import "./Pagination.css";  
export default function Pagination({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  postPerPage,
  onPageSizeChange
}) {
  return (
    <div className="pagination">

      <select value={postPerPage}
      onChange={(e)=> onPageSizeChange(Number(e.target.value))}>
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="30">30</option>
        <option value="100">100</option>
      </select>
      <button
        onClick={onPrev}
        disabled={currentPage === 1}
      >
        Prev
      </button>

      <span>
        {currentPage} of {totalPages}
      </span>

      <button
        onClick={onNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
