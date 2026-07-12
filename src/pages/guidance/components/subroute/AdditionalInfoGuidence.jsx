import { CheckCircle2 } from "lucide-react";

const AdditionalInfoGuidence = () => {
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="max-w-2xl w-full text-[#1E293B]">
                <header className="mb-6">
                    <h1 className="text-4xl font-bold text-[#1E3A8A] mb-4">
                        Add Additional Information
                    </h1>
                    <p className="text-lg text-gray-800 leading-relaxed">
                        Follow these steps to add Additional Information to your project. This guide will walk you through the process of adding effectively.
                    </p>
                </header>
                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            If you want to add additional information, enter it in the input box.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            If something is incorrect, click the <span className="font-bold">Delete</span> button to remove it.
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">
                            Click the <span className="font-bold text-base">Save</span> button to save the additional information.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdditionalInfoGuidence;