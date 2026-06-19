const Pagination = ({ setCurrentPage, currentPage, totalPages }) => {
    const safeTotalPages = Math.max(totalPages || 1, 1);

    return (
        <div className="mt-8 flex justify-end">
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    className="rounded bg-[#1e293b] px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={currentPage === 1}
                >
                    Previous
                </button>

                {Array.from({ length: safeTotalPages }, (_, index) => index + 1).map((pageNumber) => (
                    <button
                        key={pageNumber}
                        type="button"
                        onClick={() => setCurrentPage(pageNumber)}
                        className={`w-10 rounded py-2 text-sm transition-colors ${
                            currentPage === pageNumber
                                ? 'bg-[#1C4480] text-white'
                                : 'bg-[#1e293b] text-slate-300 hover:bg-slate-700'
                        }`}
                    >
                        {pageNumber}
                    </button>
                ))}

                <button
                    type="button"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, safeTotalPages))}
                    className="rounded bg-[#1e293b] px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={currentPage === safeTotalPages}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Pagination;
