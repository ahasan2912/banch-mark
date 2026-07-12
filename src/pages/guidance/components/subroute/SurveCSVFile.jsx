import { CheckCircle2 } from "lucide-react";

const SurveCSVFile = () => {
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="max-w-4xl text-[#1A2B4B]">
                <h1 className="text-4xl font-bold text-[#1E3A8A] mb-6">
                    Add Survey Data
                </h1>

                <p className="text-lg text-gray-800 mb-6 leading-relaxed">
                    Follow these steps to upload survey data readings using a CSV file.
                    This guide will help ensure your data is formatted correctly and uploaded successfully.
                </p>
                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Select the <span className="font-bold">Project</span>, <span className="font-bold">Section</span>, and <span className="font-bold">Target</span>.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Click the <span className="font-bold">Upload CSV</span> button. The <span className="font-bold">Upload Survey CSV</span> modal will open.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Select the <span className="font-bold">Survey Date</span>.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Click <span className="font-bold">Choose File</span> and select the <span className="font-bold">Survey CSV</span> file.
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">
                            Click the <span className="font-bold text-base">Upload File</span> button to upload the survey data.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SurveCSVFile;