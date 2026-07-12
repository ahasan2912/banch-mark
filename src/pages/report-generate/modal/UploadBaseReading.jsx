import { CirclePlus, FileText } from "lucide-react";
import { useRef, useState } from "react";
import BaseReadingModal from "./BaseReadingModal";
import {
    useLazyAllTargetListQuery,
    useMultipleBaseReadingMutation
} from "../../../features/target/targetApi";
import { toast } from "react-toastify";

const UploadBaseReading = ({ selectedSectionID, selectedProjectID }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [baseReadingCsvFile, setBaseReadingCsvFile] = useState(null);
    const baseReadingCsvInputRef = useRef(null);
    const [multipleBaseReading, { isLoading }] = useMultipleBaseReadingMutation();
    const [refreshTargets] = useLazyAllTargetListQuery();

    const getShortFileName = (fileName) => {
        if (!fileName) return "";

        return fileName.length > 28 ? `${fileName.slice(0, 25)}...` : fileName;
    };

    const handleBaseReadingCsvUpload = async () => {
        if (!baseReadingCsvFile) {
            return;
        }

        const formData = new FormData();
        formData.append("csvFile", baseReadingCsvFile);

        const res = await multipleBaseReading({
            data: formData,
            projectId: selectedProjectID,
            sectionId: selectedSectionID,
        });

        if (res?.data?.success) {
            await refreshTargets({
                projectId: selectedProjectID,
                sectionId: selectedSectionID,
            }, false);
            toast.success("Basereading added successfully!");
            setBaseReadingCsvFile(null);
            if (baseReadingCsvInputRef.current) {
                baseReadingCsvInputRef.current.value = "";
            }
        } else {
            toast.error(res?.data?.message || "Basereading added failed!");
        };
    };

    const handleBaseReadingCsvChange = (e) => {
        const selectedFile = e.target.files[0];

        if (selectedFile) {
            setBaseReadingCsvFile(selectedFile);
        }
    };

    return (
        <div className="mt-5 flex w-full flex-col gap-4 rounded-lg border border-slate-700 bg-[#1e2d4d] px-6 py-4 shadow-lg sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
                {/* single baseReading file.... */}
                {/* <button
                    // disabled={target === null}
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#22c55e] hover:bg-[#16a34a] disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-70 text-white px-3 py-3 rounded-md flex items-center transition-all shadow-sm text-sm font-semibold gap-1 cursor-pointer">
                    <CirclePlus size={20} />
                    BaseReading
                </button> */}

                <label className={`rounded-md bg-[#2f4672] px-3 py-3 text-white shadow-sm transition-all  opacity-60  hover:bg-[#294b88] flex items-center gap-2 text-sm font-semibold`}>
                    <FileText size={20} />
                    Choose File
                    <input
                        ref={baseReadingCsvInputRef}
                        type="file"
                        accept=".csv"
                        className="hidden"
                        // disabled={target === null}
                        onChange={handleBaseReadingCsvChange}
                    />
                </label>

                <button
                    // disabled={target === null || !baseReadingCsvFile || isLoading}
                    disabled={isLoading}
                    onClick={handleBaseReadingCsvUpload}
                    className="bg-[#22c55e] hover:bg-[#16a34a] disabled:bg-slate-500 disabled:text-slate-300 text-white px-3 py-3 rounded-md flex items-center transition-all shadow-sm text-sm font-semibold gap-1 cursor-pointer disabled:cursor-not-allowed disabled:shadow-none">
                    {isLoading ? (
                        <span className="h-5 w-5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                    ) : (
                        <CirclePlus size={20} />
                    )}
                    {isLoading ? "Uploading BaseReading..." : "Upload BaseReading"}
                </button>
            </div>
            {baseReadingCsvFile && (
                <p className="text-sm font-medium text-white sm:text-right">
                    Selected file: <span className="text-green-300">{getShortFileName(baseReadingCsvFile.name)}</span>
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
