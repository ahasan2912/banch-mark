import { CheckCircle2 } from "lucide-react";

const MonitoringStage = () => {
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="max-w-2xl w-full text-[#1e293b]">
                <h1 className="text-4xl font-bold text-[#1E3A8A] mb-6">
                    View Report
                </h1>
                <p className="text-lg text-gray-800 mb-8 leading-relaxed">
                    Follow the steps below to view a report. This guide will show you how to open and download the report PDF successfully.
                </p>
                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            After completing all the previous steps, click the <span className="font-bold">View Report</span> button.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            All project reports will be listed here. Each project may contain one or more reports.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Click <span className="font-bold">Reports</span> to view two options:
                            <span className="font-bold"> Latest Report</span> for the selected project or
                            <span className="font-bold"> All Reports</span> for that project.
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">
                            Click the <span className="font-bold text-base">View</span> icon to open and view the selected report PDF.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MonitoringStage;