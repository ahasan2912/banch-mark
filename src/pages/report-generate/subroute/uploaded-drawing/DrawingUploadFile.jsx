import { FileText, FileUp, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAddDrawingsUploadFileMutation } from "../../../../features/projects/projectApi";
import { toast } from "react-toastify";

const DrawingUploadFile = ({ projectId }) => {
    const [images, setImages] = useState([]);
    const fileInputRef = useRef(null);
    const imagesRef = useRef([]);
    const [addDrawingsUploadFile, { isLoading }] = useAddDrawingsUploadFileMutation();

    useEffect(() => {
        return () => {
            imagesRef.current.forEach(({ previewUrl }) => URL.revokeObjectURL(previewUrl));
        };
    }, []);

    const updateImages = (nextImages) => {
        imagesRef.current = nextImages;
        setImages(nextImages);
    };

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);

        if (selectedFiles.length === 0) {
            return;
        }

        if (images.length + selectedFiles.length > 5) {
            toast.error("You can upload a maximum of 5 images at a time.");
            e.target.value = "";
            return;
        }

        const invalidFile = selectedFiles.some((file) => !file.type.startsWith("image/"));
        if (invalidFile) {
            toast.error("Please select image files only.");
            e.target.value = "";
            return;
        }

        const nextImages = selectedFiles.map((file) => ({
            file,
            previewUrl: URL.createObjectURL(file),
        }));
        updateImages([...images, ...nextImages]);
        e.target.value = "";
    };

    const handleRemoveImage = (imageIndex) => {
        URL.revokeObjectURL(images[imageIndex].previewUrl);
        updateImages(images.filter((_, index) => index !== imageIndex));

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleImageUpload = async () => {
        if (images.length === 0) {
            return;
        }

        const formData = new FormData();
        images.forEach(({ file }) => {
            formData.append("drawings", file);
        });

        const res = await addDrawingsUploadFile({
            data: formData,
            projectId: projectId
        });
        if (res?.data?.success) {
            toast.success(`${images.length} drawing${images.length > 1 ? "s" : ""} uploaded successfully!`);
            images.forEach(({ previewUrl }) => URL.revokeObjectURL(previewUrl));
            updateImages([]);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        } else {
            toast.error(res?.error?.data?.errors?.[0]?.message || "Drawing upload failed!");
        }
    }

    return (
        <div className="w-full px-6 py-4 bg-[#1e2d4d] rounded-lg shadow-lg border border-slate-700">
            <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-semibold text-white">Upload Drawings</h3>
                    <p className="text-xs text-slate-300">Select 1 to 5 images at a time</p>
                </div>
                <div className="flex items-center gap-2">
                    <label className="bg-[#2f4672] hover:bg-[#294b88] text-white px-3 py-3 rounded-md flex items-center gap-2 transition-all shadow-sm cursor-pointer">
                        <FileText size={20} />
                        <span className="text-sm font-semibold">Choose Images</span>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={handleFileChange}
                        />
                    </label>
                    <button
                        onClick={handleImageUpload}
                        disabled={images.length === 0 || isLoading}
                        className="bg-[#22c55e] hover:bg-[#16a34a] disabled:bg-slate-500 disabled:text-slate-300 text-white px-3 py-3 rounded-md flex items-center transition-all shadow-sm cursor-pointer disabled:cursor-not-allowed disabled:shadow-none text-sm font-semibold gap-1">
                        {isLoading ? (
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        ) : <FileUp className="font-bold" size={20} />}
                        {isLoading ? "Uploading..." : `Upload ${images.length || ""} Image${images.length === 1 ? "" : "s"}`}
                    </button>
                </div>
            </div>

            {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-4">
                    {images.map(({ file, previewUrl }, index) => (
                        <div key={`${file.name}-${file.lastModified}`} className="relative overflow-hidden rounded-md border border-slate-600 bg-slate-800">
                            <img
                                src={previewUrl}
                                alt={`Preview ${index + 1}: ${file.name}`}
                                className="w-full h-24 object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                disabled={isLoading}
                                aria-label={`Remove ${file.name}`}
                                className="absolute top-1 right-1 p-1 text-white bg-black/70 hover:bg-red-600 rounded-full transition-colors disabled:cursor-not-allowed">
                                <X size={14} />
                            </button>
                            <p className="px-2 py-1 text-xs text-slate-200 truncate" title={file.name}>
                                {file.name}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DrawingUploadFile;
