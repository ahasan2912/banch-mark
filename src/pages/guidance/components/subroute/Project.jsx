import { CheckCircle2, Plus } from "lucide-react";

const Project = () => {
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="w-full max-w-4xl text-[#1e293b]">
                <h1 className="text-4xl font-bold text-[#1E3A8A] mb-6">
                    Project Creation
                </h1>

                <p className="text-lg text-gray-800 mb-8 leading-relaxed">
                    Follow these steps to create a new project in the system. This guide will walk you through the necessary steps to set up a new project.
                </p>
                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>Click the <span className="font-bold">Report Generation</span> button.</span>
                    </div>
                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span className="flex items-center gap-1">Click <span> <Plus size={20} /> </span> Icon for create new project.</span>
                    </div>
                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span className="flex items-center gap-1">The <span className="font-bold">New Project</span> modal will open. Fill in all the required input fields carefully.</span>
                    </div>
                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>Ensure that the <span className="font-bold">Alert</span> value is greater than the <span className="font-bold">Warning</span> value before saving the project.</span>
                    </div>
                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">Click the <span className="font-bold text-base">Submit</span> button to create your project.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Project;