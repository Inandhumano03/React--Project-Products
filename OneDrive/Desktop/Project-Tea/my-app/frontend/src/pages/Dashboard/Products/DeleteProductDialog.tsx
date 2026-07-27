import { AlertTriangle, X } from "lucide-react";

import type{
    DeleteProductDialogProps,
} from "./products.types";

const DeleteProductDialog = ({
    open,
    product,
    loading = false,
    onClose,
    onDelete,
}: DeleteProductDialogProps) => {

    if (!open || !product) return null;

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/60
                p-4
            "
        >

            <div
                className="
                    w-full
                    max-w-md
                    rounded-2xl
                    border
                    border-[#2B2622]
                    bg-[#171412]
                "
            >

                {/* Header */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-[#2B2622]
                        p-6
                    "
                >

                    <div className="flex items-center gap-3">

                        <div
                            className="
                                rounded-full
                                bg-red-500/10
                                p-3
                            "
                        >
                            <AlertTriangle
                                className="text-red-400"
                                size={20}
                            />
                        </div>

                        <h2
                            className="
                                text-lg
                                font-semibold
                                text-white
                            "
                        >
                            Delete Product
                        </h2>

                    </div>

                    <button
                        onClick={onClose}
                    >
                        <X
                            className="text-gray-400"
                        />
                    </button>

                </div>

                {/* Body */}

                <div className="p-6">

                    <p className="text-gray-300">
                        Are you sure you want to delete
                    </p>

                    <p
                        className="
                            mt-2
                            font-semibold
                            text-white
                        "
                    >
                        {product.productName}?
                    </p>

                    <p
                        className="
                            mt-4
                            text-sm
                            text-red-400
                        "
                    >
                        This action cannot be undone.
                    </p>

                </div>

                {/* Footer */}

                <div
                    className="
                        flex
                        justify-end
                        gap-3
                        border-t
                        border-[#2B2622]
                        p-6
                    "
                >

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="
                            rounded-lg
                            border
                            border-[#2B2622]
                            px-5
                            py-2
                            text-white
                            transition
                            hover:bg-[#1B1715]
                        "
                    >
                        Cancel
                    </button>

                    <button
                        onClick={() =>
                            onDelete(product)
                        }
                        disabled={loading}
                        className="
                            rounded-lg
                            bg-red-600
                            px-5
                            py-2
                            font-medium
                            text-white
                            transition
                            hover:bg-red-500
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    >
                        {loading
                            ? "Deleting..."
                            : "Delete"}
                    </button>

                </div>

            </div>

        </div>

    );

};

export default DeleteProductDialog;