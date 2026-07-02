import React from 'react';
import { Eye } from 'lucide-react';
import { useAllProjectsListQuery } from '../../../../features/projects/projectApi';
import ProjectTableSkeleton from '../../../../components/laoding-skeleton/ProjectTableSkeleton';

const ProjectTable = ({ selectedRows, setSelectedRows }) => {
    const { data: projects, isLoading } = useAllProjectsListQuery();

    if (isLoading) {
        return <ProjectTableSkeleton />
    }

    const handleSelectRow = (row, checked) => {
        if (checked) {
            setSelectedRows((previousRows) => [...previousRows, row]);
            return;
        }

        setSelectedRows((previousRows) =>
            previousRows.filter((selectedRow) => selectedRow.rowId !== row.rowId)
        );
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

    function formatDateToDMY(isoDate) {
        const date = new Date(isoDate);

        const day = String(date.getUTCDate()).padStart(2, "0");
        const month = String(date.getUTCMonth() + 1).padStart(2, "0");
        const year = date.getUTCFullYear();

        return `${day}-${month}-${year}`;
    }
    return (
        <tbody>
            {projects?.data?.data?.map((item, index) => {
                const row = { ...item, rowId: index };
                const isSelected = selectedRows.some(
                    (selectedRow) => selectedRow.rowId === row.rowId
                );

                return (
                    <tr
                        key={`${item.id}-${index}`}
                        className="h-12.25 border-t-[3px] border-[#afd9ff] bg-[#eaf8ff]">
                        <td className="px-3 text-base font-normal text-[#102b50]">
                            {item.name}
                        </td>
                        <td className="px-3 text-base font-normal text-[#102b50]">
                            {formatDateToDMY(item.lastSurveyDate)}
                        </td>
                        <td className="px-3 text-center text-base font-normal text-[#102b50]">
                            {item.totalSurvey}
                        </td>
                        <td className="px-3 text-center">
                            {item.reportPdfUrl ? (
                                <button
                                    type="button"
                                    onClick={() => handleReportView(item.reportPdfUrl)}
                                    className="inline-flex cursor-pointer items-center justify-center text-[#102b50] transition hover:text-[#1b5f99]"
                                    aria-label={`View report for ${item.name}`}
                                >
                                    <Eye size={22} />
                                </button>
                            ) : (
                                <input
                                    type="checkbox"
                                    aria-label={`Select ${item.name}`}
                                    checked={isSelected}
                                    onChange={(event) =>
                                        handleSelectRow(row, event.target.checked)
                                    }
                                    className="h-4.5 w-4.5 cursor-pointer rounded-sm border-2 border-[#142e53] accent-[#142e53]"
                                />
                            )}
                        </td>
                    </tr>
                );
            })}
        </tbody>
    );
};

export default ProjectTable;
