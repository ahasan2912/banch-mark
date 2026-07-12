import React, { useState } from 'react';
import { FileUp, X } from 'lucide-react';
import { useSurveyCSVUploadedMutation } from '../../../features/survey/surveyApi';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';

const UploadModal = ({ setIsOpen }) => {
    const [date, setDate] = useState("");
    const [error, setError] = useState("");
    const [fileName, setFileName] = useState('');
    const [surveyCSVUploaded, { isLoading }] = useSurveyCSVUploadedMutation();
    const { section } = useSelector((state => state?.section));
    const { projectId, id } = section;
    const handleUploadButton = async () => {
        if (!date) {
            setError("Survey date is required");
            return;
        }
        setError("");

        const formData = new FormData();
        formData.append("surveyDate", JSON.stringify(date));
        formData.append("csvFile", fileName);

        const res = await surveyCSVUploaded({
            data: formData,
            sectionId: id,
            projectId: projectId
        });
        if (res?.data?.success) {
            toast.success("Survey file uploaded successfully!");
            setIsOpen(false);
        } else {
            toast.error(res?.data?.message || "Survey file uploaded failed!");
        };
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div
                className="absolute inset-0"
                onClick={() => setIsOpen(false)}></div>
            <div
                className="relative w-full max-w-125 bg-[#1a2b4b] text-blue-50 rounded-md shadow-2xl border border-blue-900/50 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-blue-800/50">
                    <h2 className="text-lg font-semibold">
                        Upload servey csv file
                    </h2>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="hover:text-white transition-colors cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-5 space-y-4">
                    {/* <p className="text-sm leading-relaxed">
                        Upload readings exported from your device. Please follow the instructions below:
                    </p> */}

                    {/* <ol className="text-sm space-y-3 opacity-90">
                        <li>1. Download the Template and Example provided below to understand the required format.</li>
                        <li>2. For new projects: You must first set up the sections and targets using the left panel before uploading the CSV file.</li>
                        <li>3. Ensure that the target names in the CSV file exactly match those in the left panel.</li>
                        <li>4. A project must be selected, and a date must be entered prior to uploading the file.</li>
                        <li>5. All readings should be in decimal format (e.g., 599.213).</li>
                        <li>6. Each target name must be unique to the project; you cannot use the same target name more than once.</li>
                        <li>7. Only CSV format is accepted (XLS files will not work).</li>
                    </ol> */}

                    <div>
                        <label className="block text-slate-300 text-sm mb-1.5">
                            Survey Date
                        </label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full border border-blue-500 rounded-md p-2.5 text-white focus:outline-none outline-none transition cursor-pointer [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:brightness-200"
                        />

                        {error && (
                            <p className="text-red-400 text-xs mt-1">
                                {error}
                            </p>
                        )}
                    </div>

                    <div className="flex border border-blue-500 rounded overflow-hidden h-12">
                        <label className="px-4 flex items-center cursor-pointer text-sm font-medium w-full">
                            <input
                                type="file"
                                required
                                className="hidden"
                                accept=".csv"
                                onChange={(e) => setFileName(e.target.files[0])}
                            />
                            {fileName?.name || "Choose CSV file"}
                        </label>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="bg-gray-500/80 hover:bg-gray-500 py-2.5 rounded text-sm font-medium transition-colors cursor-pointer">
                            Cancel
                        </button>
                        <button
                            onClick={handleUploadButton}
                            disabled={!fileName || isLoading}
                            className="bg-[#22c55e] hover:bg-[#16a34a] text-white px-3 py-3 rounded-md
                                flex items-center justify-center transition-all shadow-sm cursor-pointer
                                text-sm font-semibold gap-1 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400">
                            {isLoading ? (
                                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                                <FileUp className="font-bold" size={20} />
                            )}

                            {isLoading ? "Upload File..." : "Upload File"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadModal;

