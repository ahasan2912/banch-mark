import { CheckCircle2 } from "lucide-react";

const AdDrawingGuidence = () => {
    return (
        <div className="bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]">
            <div className="max-w-4xl text-[#1E293B]">
                <h1 className="text-4xl font-bold text-[#1E3A8A] mb-6">
                    Upload Drawing image
                </h1>

                <p className="text-lg text-gray-800 leading-relaxed">
                    Follow these steps to upload Drawing image in Project. This guide will walk you through the process of adding effectively.
                </p>
                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Select the <span className="font-bold">Project</span> and <span className="font-bold">Section</span>.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex items-center gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Click <span className="font-bold">Choose Images</span> and select the drawing image(s) you want to upload.
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">
                            Click the <span className="font-bold text-base">Upload Image</span> button to upload the drawing data.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdDrawingGuidence;