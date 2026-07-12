import { Eye } from "lucide-react";
import ReportTableSkleton from "../../../../components/laoding-skeleton/ReportTableSkleton";

const formatDateToDMY = (isoDate) => {
    if (!isoDate) return "N/A";
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return "N/A";
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();
    return `${day}-${month}-${year}`;
};

const formatTimeToHM = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleTimeString("en-BD", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
};

const handleReportView = (link) => {
    if (!link) return;
    const reportWindow = window.open(link, "_blank", "noopener,noreferrer");
    if (reportWindow) reportWindow.opener = null;
};

const MultipleReportTable = ({ isLoading, pagedData, projectName }) => {
    if (isLoading) {
        return (
            <table className="w-full">
                <ReportTableSkleton />
            </table>
        );
    }

    if (!pagedData?.length) {
        return (
            <div className="grid grid-cols-12 h-12 items-center border-t-[3px] border-[#afd9ff] bg-[#eaf8ff]">
                <div className="col-span-12 px-3 text-center text-base font-normal text-[#102b50]">
                    No reports found.
                </div>
            </div>
        );
    }

    return (
        <div>
            {pagedData.map((report, index) => (
                <div
                    key={report?.id || index}
                    className="grid grid-cols-12 h-12 items-center border-t-[3px] border-[#afd9ff] bg-[#eaf8ff] transition hover:bg-[#d8f0ff]"
                >
                    {/* Col 1 — Project Name (col-span-4) */}
                    <div className="col-span-4 px-3 text-base font-normal text-[#102b50] truncate">
                        {projectName} ({pagedData.length - index})
                    </div>

                    {/* Col 2 — Survey Date (col-span-2) */}
                    <div className="col-span-2 px-3 text-base font-normal text-[#102b50]">
                        {formatDateToDMY(report?.createdAt)}
                    </div>

                    {/* Col 3 — Survey Time (col-span-2) */}
                    <div className="col-span-2 px-3 text-base font-normal text-[#102b50]">
                        {formatTimeToHM(report?.createdAt)}
                    </div>

                    {/* Col 4 — View Report (col-span-4) */}
                    <div className="col-span-4 px-3 flex justify-end pr-10">
                        <button
                            type="button"
                            className="inline-flex cursor-pointer items-center justify-center text-[#102b50] transition hover:text-[#1b5f99] disabled:cursor-not-allowed disabled:opacity-40"
                            onClick={() => handleReportView(report?.fileUrl)}
                            disabled={!report?.fileUrl}
                            aria-label={`View report ${index + 1} for ${projectName || "project"}`}
                        >
                            <Eye size={22} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MultipleReportTable;
