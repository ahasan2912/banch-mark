import { CheckCircle2 } from "lucide-react";

const ProjectReportRequest = () => {
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="w-full max-w-4xl text-[#1e293b]">
                <header className="mb-8">
                    <h1 className="text-4xl font-bold text-[#1E3A8A] mb-6">
                        New Report Request
                    </h1>
                    <p className="text-lg text-gray-800 leading-relaxed">
                        Follow these steps to create a new report request for a project in the system. This guide will show you how to submit a new report request efficiently.
                    </p>
                </header>

                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            After completing all the previous steps, click the <span className="font-bold">New Report Request</span> button.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Select the <span className="font-bold">Project</span> for the report, complete the payment, and click the <span className="font-bold">Next</span> button.
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">
                            After the payment is successful, you will be redirected to the <span className="font-bold text-base">View Report</span> page.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectReportRequest;