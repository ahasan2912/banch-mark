import { CirclePlus, Plus } from "lucide-react";
import { useRef, useState } from "react";
import BaseReadingModal from "./BaseReadingModal";
import { useSelector } from "react-redux";

const UploadBaseReading = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [baseReadingCsvFile, setBaseReadingCsvFile] = useState(null);
    const baseReadingCsvInputRef = useRef(null);
    const { target } = useSelector((state => state?.target));

    const handleBaseReadingCsvClick = () => {
        baseReadingCsvInputRef.current?.click();
    };

    const handleBaseReadingCsvChange = (e) => {
        const selectedFile = e.target.files[0];

        if (selectedFile) {
            setBaseReadingCsvFile(selectedFile);
            console.log("Base reading CSV file:", selectedFile);
        }
    };

    return (
        <div className="mt-5 flex items-center justify-between w-full px-6 py-4 bg-[#1e2d4d] rounded-lg shadow-lg border border-slate-700">
            <div className="flex items-center gap-2">
                <button
                    disabled={target === null}
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#22c55e] hover:bg-[#16a34a] disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-70 text-white px-3 py-3 rounded-md flex items-center transition-all shadow-sm text-sm font-semibold gap-1 cursor-pointer"
                >
                    <CirclePlus size={20} />
                    Base Reading
                </button>
                <button
                    disabled={target === null}
                    onClick={handleBaseReadingCsvClick}
                    className="bg-[#22c55e] hover:bg-[#16a34a] disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-70 text-white px-3 py-3 rounded-md flex items-center transition-all shadow-sm text-sm font-semibold gap-1 cursor-pointer">
                    <CirclePlus size={20} />
                    Base Reading Csv
                </button>
                <input
                    ref={baseReadingCsvInputRef}
                    type="file"
                    accept=".csv"
                    className="hidden"
                    onChange={handleBaseReadingCsvChange}
                />
            </div>
            {baseReadingCsvFile && (
                <p className="text-sm font-medium text-white">
                    Selected file: <span className="text-green-300">{baseReadingCsvFile.name.slice(0, 25)}....</span>
                </p>
            )}
            <BaseReadingModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default UploadBaseReading;
