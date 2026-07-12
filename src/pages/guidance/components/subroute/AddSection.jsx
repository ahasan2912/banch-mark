import { CheckCircle2, Plus } from "lucide-react";

const AddSection = () => {
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="max-w-2xl w-full text-[#1E293B]">
                <h1 className="text-4xl font-bold text-[#1E3A8A] mb-6">
                    Add a Section
                </h1>
                <p className="text-lg mb-8 leading-relaxed">
                    Follow these steps to add sections to your project. This guide will help you organize your project by adding sections efficiently.
                </p>
                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Select a project from the <span className="font-bold">Project List</span>.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex  gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span className="flex items-center gap-1 flex-wrap">
                            Click the <Plus size={20} /> icon on the left side to create a new{" "}
                            <span className="font-bold">Section</span> under the selected project.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            The <span className="font-bold">Add Section</span> modal will open.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Enter the <span className="font-bold">Section Name</span> and fill in all the required input fields carefully.
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">
                            Click the <span className="font-bold text-base">Add Section</span> button to create the section.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddSection;