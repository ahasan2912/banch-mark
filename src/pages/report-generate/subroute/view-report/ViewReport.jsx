import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReportsListQuery } from "../../../../features/report/reportApi";
import ReportTable from "./ReportTable";

const PER_PAGE = 10;

const ViewReport = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const { data: reports, isLoading, refetch } = useReportsListQuery();

    useEffect(() => {
        refetch();
    }, [refetch]);

    const reportList = reports?.data || [];
    const totalPages = Math.max(1, Math.ceil(reportList.length / PER_PAGE));

    const pagedData = reportList.slice(
        (currentPage - 1) * PER_PAGE,
        currentPage * PER_PAGE
    );

    const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
    const handleNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

    const startItem = reportList.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
    const endItem = Math.min(currentPage * PER_PAGE, reportList.length);

    return (
        <div className="px-4 pt-3.5">
            <div className="w-full overflow-x-auto rounded-lg border-[3px] border-[#9ecbff]">
                <table className="w-full min-w-190 border-collapse text-left">
                    <thead>
                        <tr className="h-12.5 bg-[#1b365d]">
                            <th className="w-[28%] px-3 text-[15px] font-semibold text-[#bfd8f6]">
                                Project Name
                            </th>
                            <th className="w-[34%] px-3 text-[15px] font-semibold text-[#bfd8f6]">
                                Last Surveyed
                            </th>
                            <th className="w-[16%] px-3 text-center text-[15px] font-semibold text-[#bfd8f6]">
                                Report List
                            </th>
                        </tr>
                    </thead>
                    <ReportTable pagedData={pagedData} isLoading={isLoading} />
                </table>
            </div>

            {/* Pagination controls */}
            {!isLoading && reportList.length > 0 && (
                <div className="mt-4 flex items-center justify-between">
                    <p className="text-base text-[#5E91DF]">
                        Showing {startItem}–{endItem} of {reportList.length}
                    </p>

                    <div className="flex items-center gap-1">
                        <button
                            onClick={handlePrev}
                            disabled={currentPage === 1}
                            className="flex h-9 w-9 items-center justify-center rounded border border-[#9ecbff] bg-[#eaf8ff] text-[#1b365d] transition hover:bg-[#d0ecff] disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Previous page"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`flex h-8 w-8 items-center justify-center rounded border text-sm font-medium transition ${page === currentPage
                                    ? "border-[#497bc8] bg-[#497bc8] text-white"
                                    : "border-[#9ecbff] bg-[#eaf8ff] text-[#1b365d] hover:bg-[#d0ecff]"
                                    }`}
                                aria-label={`Page ${page}`}
                                aria-current={page === currentPage ? "page" : undefined}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            onClick={handleNext}
                            disabled={currentPage === totalPages}
                            className="flex h-8 w-8 items-center justify-center rounded border border-[#9ecbff] bg-[#eaf8ff] text-[#1b365d] transition hover:bg-[#d0ecff] disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Next page"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ViewReport;