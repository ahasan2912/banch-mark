import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectTable from "./ProjectTable";
import { useDispatch } from "react-redux";
import { selectedProjects } from "../../../../features/projects/projectSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAllProjectsListQuery } from "../../../../features/projects/projectApi";

const PER_PAGE = 10;

const RequestNewReport = () => {
    const [selectedRows, setSelectedRows] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { data: projects, isLoading } = useAllProjectsListQuery(undefined, {
        refetchOnMountOrArgChange: true,
    });
    const projectList = projects?.data?.data || [];

    const totalPages = Math.max(1, Math.ceil(projectList.length / PER_PAGE));
    const pagedData = projectList.slice(
        (currentPage - 1) * PER_PAGE,
        currentPage * PER_PAGE
    );

    const startItem = projectList.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
    const endItem = Math.min(currentPage * PER_PAGE, projectList.length);

    const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
    const handleNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

    const handleNextStep = () => {
        const selectedRowInfo = selectedRows.map((row) => ({
            id: row.id,
            projectName: row.name,
            lastSurveyed: row.lastSurveyDate,
            surveyCount: row.totalSurvey,
        }));

        if (selectedRows?.length > 0) {
            dispatch(selectedProjects(selectedRowInfo));
            navigate('/report-generation/order-place');
        } else {
            toast.error('Please select a project!');
        }
    };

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
                                Survey Count
                            </th>
                            <th className="w-[16%] px-3 text-center text-[15px] font-semibold text-[#bfd8f6]">
                                Select
                            </th>
                        </tr>
                    </thead>
                    <ProjectTable
                        pagedData={pagedData}
                        isLoading={isLoading}
                        selectedRows={selectedRows}
                        setSelectedRows={setSelectedRows}
                    />
                </table>
            </div>

            {/* Pagination controls */}
            {!isLoading && projectList.length > 0 && (
                <div className="mt-4 flex items-center justify-between">
                    <p className="text-sm text-[#5E91DF]">
                        Showing {startItem}–{endItem} of {projectList.length}
                    </p>

                    <div className="flex items-center gap-1">
                        <button
                            onClick={handlePrev}
                            disabled={currentPage === 1}
                            className="flex h-8.5 w-8.5 items-center justify-center rounded border border-[#9ecbff] bg-[#eaf8ff] text-[#1b365d] transition hover:bg-[#d0ecff] disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Previous page"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`flex h-8 w-8 items-center justify-center rounded border text-sm font-medium transition ${
                                    page === currentPage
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

            <button
                onClick={handleNextStep}
                className="mt-5 px-8 py-2.5 rounded bg-[#497bc8] text-base font-medium text-white transition-colors hover:bg-[#5b8edc] cursor-pointer"
            >
                Next
            </button>
        </div>
    );
};

export default RequestNewReport;
