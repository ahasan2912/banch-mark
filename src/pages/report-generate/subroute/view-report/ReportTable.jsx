import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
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

const ReportTable = ({ pagedData, isLoading }) => {
    if (isLoading) {
        return <ReportTableSkleton />;
    }

    return (
        <tbody>
            {pagedData.length > 0 ? (
                pagedData.map((report, index) => (
                    <tr
                        key={report?.projectId || index}
                        className="h-12.25 border-t-[3px] border-[#afd9ff] bg-[#eaf8ff]"
                    >
                        <td className="px-3 text-base font-normal text-[#102b50]">
                            {report?.projectName || "N/A"}
                        </td>
                        <td className="px-3 text-base font-normal text-[#102b50]">
                            {formatDateToDMY(report?.latestReport?.createdAt)}
                        </td>
                        <td className="px-3 text-center">
                            <Link
                                to={`/report-generation/view-report/${report?.projectId}`}
                                aria-label={`View reports for ${report?.projectName || "project"}`}
                                className="inline-flex items-center gap-1 rounded-full bg-[#547db6] px-3 py-1 transition hover:bg-[#254a80]"
                            >
                                <FileText size={15} className="text-[#bfd8f6] shrink-0" />
                                <span className="text-sm font-semibold text-[#bfd8f6]">
                                    Reports
                                </span>
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#243858] text-xs font-bold text-[#bfd8f6]">
                                    {report?.reports?.length ?? 0}
                                </span>
                            </Link>
                        </td>
                    </tr>
                ))
            ) : (
                <tr className="h-12.25 border-t-[3px] border-[#afd9ff] bg-[#eaf8ff]">
                    <td
                        colSpan={3}
                        className="px-3 text-center text-base font-normal text-[#102b50]"
                    >
                        No reports found.
                    </td>
                </tr>
            )}
        </tbody>
    );
};

export default ReportTable;
