import { useState } from "react";
import ProjectTable from "./ProjectTable";
import { useDispatch } from "react-redux";
import { selectedProjects } from "../../../../features/projects/projectSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const RequestNewReport = () => {
    const [selectedRows, setSelectedRows] = useState([]);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleNext = () => {
        const selectedRowInfo = selectedRows.map((row) => ({
            id: row.id,
            projectName: row.name,
            lastSurveyed: row.lastSurveyDate,
            surveyCount: row.totalSurvey,
        }));

        if (selectedRows?.length > 0) {
            dispatch(selectedProjects(selectedRowInfo));
            navigate('/report-generation/order-place');
        } else{
            toast.error('Plase select project!')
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
                        selectedRows={selectedRows}
                        setSelectedRows={setSelectedRows}
                    />
                </table>
            </div>

            <button
                onClick={handleNext}
                className="mt-5 px-8 py-2.5 rounded bg-[#497bc8] text-base font-medium text-white transition-colors hover:bg-[#5b8edc] cursor-pointer"
            >
                Next
            </button>
        </div>
    );
};

export default RequestNewReport;
