export const Pagination = ({ currentPage, totalPages, onPageChange }: { currentPage: number, totalPages: number, onPageChange: (p: number) => void }) => (
  <div className="flex gap-2 justify-center mt-8">
    <button disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)} className="px-3 py-1 rounded bg-dark-800 disabled:opacity-50 text-dark-200">Prev</button>
    <span className="px-3 py-1 text-dark-200">Page {currentPage} of {totalPages}</span>
    <button disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)} className="px-3 py-1 rounded bg-dark-800 disabled:opacity-50 text-dark-200">Next</button>
  </div>
);