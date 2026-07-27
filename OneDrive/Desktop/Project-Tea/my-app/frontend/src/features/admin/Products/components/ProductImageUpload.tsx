import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Upload,
    Image as ImageIcon,
    Trash2,
    RefreshCw,
} from "lucide-react";

import type { ProductImageUploadProps } from "../product.types";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ACCEPTED_TYPES = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
];

const ProductImageUpload = ({
    value,
    previewUrl,
    onChange,
    error,
}: ProductImageUploadProps) => {

    const inputRef = useRef<HTMLInputElement>(null);

    const objectUrlRef = useRef<string | null>(null);

    const [dragging, setDragging] = useState(false);

    const [preview, setPreview] = useState<string | null>(
        previewUrl ?? null
    );

    /* -------------------------------------------------------------------------- */
    /* Sync Preview                                                               */
    /* -------------------------------------------------------------------------- */

    useEffect(() => {

        // Remove previous object URL
        if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
            objectUrlRef.current = null;
        }

        if (value) {

            const objectUrl = URL.createObjectURL(value);

            objectUrlRef.current = objectUrl;

            setPreview(objectUrl);

        } else {

            // Restore existing product image in edit mode
            setPreview(previewUrl ?? null);

        }

        return () => {
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current);
                objectUrlRef.current = null;
            }
        };

    }, [value, previewUrl]);

    /* -------------------------------------------------------------------------- */

    const validateFile = (file: File) => {

        if (!ACCEPTED_TYPES.includes(file.type)) {
            alert("Only JPG, JPEG, PNG and WEBP images are allowed.");
            return false;
        }

        if (file.size > MAX_FILE_SIZE) {
            alert("Maximum file size is 5 MB.");
            return false;
        }

        return true;
    };

    /* -------------------------------------------------------------------------- */

    const handleFile = (file?: File) => {

        if (!file) return;

        if (!validateFile(file)) return;

        onChange(file);

    };

    /* -------------------------------------------------------------------------- */

    const handleInputChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {

        const file = event.target.files?.[0];

        handleFile(file);

        // Allow selecting the same image again
        event.target.value = "";

    };

    /* -------------------------------------------------------------------------- */

    const handleDrop = (
        event: React.DragEvent<HTMLDivElement>
    ) => {

        event.preventDefault();
        event.stopPropagation();

        setDragging(false);

        const file = event.dataTransfer.files?.[0];

        handleFile(file);

    };

    /* -------------------------------------------------------------------------- */

    const removeImage = () => {

        onChange(undefined);

        // Create Mode -> null
        // Edit Mode -> existing image
        setPreview(previewUrl ?? null);

        if (inputRef.current) {
            inputRef.current.value = "";
        }

    };

    /* -------------------------------------------------------------------------- */

    return (
        <div className="space-y-4">

            <motion.div
                whileHover={{ scale: 1.01 }}
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`
                    cursor-pointer
                    rounded-2xl
                    border-2
                    border-dashed
                    p-8
                    transition-all
                    ${
                        dragging
                            ? "border-amber-500 bg-amber-500/10"
                            : "border-zinc-700 hover:border-amber-500"
                    }
                `}
            >

                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleInputChange}
                />

                <div className="flex flex-col items-center gap-4 text-center">

                    <div className="rounded-full bg-zinc-800 p-4">
                        <Upload
                            size={28}
                            className="text-amber-400"
                        />
                    </div>

                    <div>

                        <h4 className="font-semibold text-white">
                            Upload Product Image
                        </h4>

                        <p className="mt-1 text-sm text-zinc-400">
                            Drag & Drop or click to browse
                        </p>

                        <p className="mt-2 text-xs text-zinc-500">
                            JPG • PNG • WEBP
                            <br />
                            Maximum size: 5 MB
                        </p>

                    </div>

                </div>

            </motion.div>

            {error && (
                <p className="text-sm text-red-500">
                    {error}
                </p>
            )}

            <AnimatePresence>

                {preview && (

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 10,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            y: -10,
                        }}
                        className="
                            overflow-hidden
                            rounded-2xl
                            border
                            border-zinc-700
                            bg-zinc-900
                        "
                    >

                        <div className="aspect-video overflow-hidden bg-black">

                            <img
                                src={preview}
                                alt="Preview"
                                className="h-full w-full object-cover"
                            />

                        </div>

                        <div className="flex items-center justify-between p-4">

                            <div className="flex items-center gap-3">

                                <ImageIcon
                                    size={20}
                                    className="text-amber-400"
                                />

                                <div>

                                    <p className="text-sm font-medium text-white">
                                        {value?.name ?? "Current Image"}
                                    </p>

                                    {value && (
                                        <p className="text-xs text-zinc-400">
                                            {(value.size / 1024).toFixed(1)} KB
                                        </p>
                                    )}

                                </div>

                            </div>

                            <div className="flex gap-2">

                                <button
                                    type="button"
                                    onClick={() => inputRef.current?.click()}
                                    className="
                                        rounded-lg
                                        border
                                        border-zinc-700
                                        p-2
                                        transition
                                        hover:border-amber-500
                                    "
                                >
                                    <RefreshCw size={18} />
                                </button>

                                <button
                                    type="button"
                                    onClick={removeImage}
                                    className="
                                        rounded-lg
                                        border
                                        border-red-500/40
                                        p-2
                                        text-red-400
                                        transition
                                        hover:bg-red-500/10
                                    "
                                >
                                    <Trash2 size={18} />
                                </button>

                            </div>

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </div>
    );
};

export default ProductImageUpload;