import ProjectTable from "../request-new-report/ProjectTable";
import ReportTable from "./ReportTable";

const ViewReport = () => {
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
                                Report View
                            </th>
                        </tr>
                    </thead>
                    <ReportTable />
                </table>
            </div>
        </div>
    );
};

export default ViewReport;