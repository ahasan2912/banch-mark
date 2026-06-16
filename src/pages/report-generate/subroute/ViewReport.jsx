import { Eye } from "lucide-react";
// import { useAllReportListQuery } from "../../../features/report/reportApi";
import { useAllProjectsListQuery } from "../../../features/projects/projectApi";

const ViewReport = () => {
    // const { data: projecstList, isLoading: isProjectLoading } = useAllProjectsListQuery();
    // const { data: allRepors, isLoading: isReportLoading } = useAllReportListQuery();

    // if (isProjectLoading) {
    //     return <div>Laoding.....</div>
    // }

    const data = [
        {
            name: "London Bridge, London, UK",
            report: "London bridge, Uk abcd 1233456a alnbo.pdf",
        },
    ];

    // console.log(projecstList?.data?.data);
    // console.log(allRepors?.data);
    // name

    return (
        <div className="p-4">
            <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#1e2f4d]">
                            <th className="px-4 py-4 text-base font-semibold text-slate-200 uppercase tracking-wide">
                                Project Name
                            </th>
                            <th className="px-4 py-4 text-base font-semibold text-slate-200 uppercase tracking-wide text-right">
                                View Report
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((item) => (
                            <tr
                                key={item?.id}
                                className="bg-[#eef7ff] border-t border-sky-200 hover:bg-[#e2f0fd] transition-colors"
                            >
                                <td className="px-4 py-3 text-[#1e2f4d] font-medium text-base">
                                    {item.name}
                                </td>

                                <td className="px-4 py-3 text-right">
                                    <button
                                        className="inline-flex p-2 bg-[#cce4ff] rounded-sm hover:bg-blue-200 transition-colors cursor-pointer"
                                    >
                                        <Eye size={20} className="text-blue-600" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ViewReport;