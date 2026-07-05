import { useState } from "react";
import { useReportsListQuery } from "../../../../features/report/reportApi";
import MultipleReportTable from "./MultipleReportTable";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useParams } from "react-router-dom";

const PER_PAGE = 10;

const MultipleReport = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const { id } = useParams();
    const { data: reports, isLoading } = useReportsListQuery();

    const singleReport = reports?.data?.find((report) => report?.projectId === id);
    const reportList = singleReport?.reports || [];
    const projectName = singleReport?.projectName;

    const totalPages = Math.max(1, Math.ceil(reportList.length / PER_PAGE));
    const pagedData = reportList.slice(
        (currentPage - 1) * PER_PAGE,
        currentPage * PER_PAGE
    );

    const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
    const handleNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

    const startItem = reportList.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
    const endItem = Math.min(currentPage * PER_PAGE, reportList.length);

    const handleReportView = () => {
        const link = singleReport?.latestReport?.fileUrl
        if (!link) return;
        const reportWindow = window.open(link, "_blank", "noopener,noreferrer");
        if (reportWindow) reportWindow.opener = null;
    };

    return (
        <div className="px-4 pt-3.5">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between rounded-lg bg-[#1b365d] px-5 py-3.5">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#7aaee8]">
                        Project
                    </p>
                    <h1 className="mt-0.5 text-xl font-bold text-white">
                        {projectName || "—"}
                    </h1>
                </div>
                <button onClick={handleReportView} className="rounded-sm border border-[#9ecbff] bg-[#eaf8ff] px-4 py-1.5 text-base font-semibold text-[#1b365d] transition hover:bg-[#d0ecff] cursor-pointer">
                    Latest Report
                </button>
            </div>

            {/* Grid table */}
            <div className="w-full rounded-lg border-[3px] border-[#9ecbff] overflow-hidden">
                {/* Head row */}
                <div className="grid grid-cols-12 bg-[#1b365d] h-12 items-center">
                    <div className="col-span-4 px-3 text-[15px] font-semibold text-[#bfd8f6]">
                        Project Name
                    </div>
                    <div className="col-span-2 px-3 text-[15px] font-semibold text-[#bfd8f6]">
                        Survey Date
                    </div>
                    <div className="col-span-2 px-3 text-[15px] font-semibold text-[#bfd8f6]">
                        Survey Time
                    </div>
                    <div className="col-span-4 px-3 text-[15px] font-semibold text-[#bfd8f6] text-right">
                        View Report
                    </div>
                </div>

                {/* Body rows */}
                <MultipleReportTable
                    pagedData={pagedData}
                    isLoading={isLoading}
                    projectName={projectName}
                />
            </div>

            {/* Pagination */}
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

export default MultipleReport;
