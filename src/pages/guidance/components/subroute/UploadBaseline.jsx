import { CheckCircle2 } from 'lucide-react';

const UploadBaseline = () => {
    return (
        <div className='bg-[#b2d1f0] flex px-6 py-4 mt-2 rounded-lg min-h-[74vh]'>
            <div className="max-w-3xl w-full text-[#1E293B]">
                <header className="mb-6">
                    <h1 className="text-4xl font-bold mb-6 text-[#1e3a8a]">
                        Add BaseReading Data
                    </h1>
                    <p className="text-lg text-gray-800 mb-8 leading-relaxed">
                        Follow these steps to upload baseline data using a CSV file. This guide will help ensure that your baseline data is formatted and uploaded successfully.
                    </p>
                </header>

                <div className="space-y-4">
                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Select the <span className="font-bold">Project</span> and <span className="font-bold">Section</span>.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            Click <span className="font-bold">Choose File</span> to select the <span className="font-bold">BaseReading CSV</span> file, then click the <span className="font-bold">Upload BaseReading</span> button.
                        </span>
                    </div>

                    <div className="mt-1 shrink-0 text-[#1e293b] flex gap-2 text-lg">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <span>
                            The <span className="font-bold">BaseReading CSV</span> file must follow this structure:
                            <span className="font-bold"> 1st column:</span> Point,
                            <span className="font-bold"> 2nd:</span> E,
                            <span className="font-bold"> 3rd:</span> N,
                            <span className="font-bold"> 4th:</span> Z.
                            <span>{" "}</span>
                            <span className="font-bold">Example:</span> (1, 0.303, 0.303, 0.303)
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <CheckCircle2 className="w-6 h-6 mt-1 shrink-0" />
                        <p className="text-lg">
                            Click the <span className="font-bold text-base">Upload BaseReading</span> button to upload the BaseReading  data.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadBaseline;