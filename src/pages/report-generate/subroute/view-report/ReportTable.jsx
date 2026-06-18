import { Eye } from "lucide-react";
import { useReportsListQuery } from "../../../../features/report/reportApi";
import ReportTableSkleton from "../../../../components/laoding-skeleton/ReportTableSkleton";

const ReportTable = () => {
    const { data: reports, isLoading } = useReportsListQuery();
    const reportList = reports?.data || [];

    if (isLoading) {
        return <ReportTableSkleton />;
    }

    const formatDateToDMY = (isoDate) => {
        if (!isoDate) {
            return "N/A";
        }

        const date = new Date(isoDate);

        if (Number.isNaN(date.getTime())) {
            return "N/A";
        }

        const day = String(date.getUTCDate()).padStart(2, "0");
        const month = String(date.getUTCMonth() + 1).padStart(2, "0");
        const year = date.getUTCFullYear();

        return `${day}-${month}-${year}`;
    };

    const handleReportView = (link) => {
        if (!link) {
            return;
        }

        const reportWindow = window.open(link, "_blank", "noopener,noreferrer");

        if (reportWindow) {
            reportWindow.opener = null;
        }
    };

    return (
        <tbody>
            {reportList.length > 0 ? (
                reportList.map((report, index) => {
                    const fileUrl = report?.reports?.[0]?.fileUrl;

                    return (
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
                            <td className="px-3 text-center text-base font-normal text-[#102b50]">
                                <button
                                    type="button"
                                    className="inline-flex cursor-pointer items-center justify-center text-[#102b50] transition hover:text-[#1b5f99] disabled:cursor-not-allowed disabled:opacity-40"
                                    onClick={() => handleReportView(fileUrl)}
                                    disabled={!fileUrl}
                                    aria-label={`View report for ${report?.projectName || "project"}`}
                                >
                                    <Eye size={22} />
                                </button>
                            </td>
                        </tr>
                    );
                })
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
