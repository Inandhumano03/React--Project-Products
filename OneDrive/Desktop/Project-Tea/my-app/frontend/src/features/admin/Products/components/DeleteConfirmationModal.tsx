import { AlertTriangle } from "lucide-react";

import ProductModal from "./ProductModal";

import type {
    DeleteConfirmationModalProps,
} from "../product.types";

const DeleteConfirmationModal = ({
    open,
    loading = false,
    productName,
    onClose,
    onConfirm,
}: DeleteConfirmationModalProps) => {

    return (
        <ProductModal
            open={open}
            title="Delete Product"
            onClose={loading ? () => {} : onClose}
            size="sm"
        >
            <div className="space-y-6">

                {/* Warning Icon */}

                <div className="flex justify-center">

                    <div
                        className="
                            flex
                            h-20
                            w-20
                            items-center
                            justify-center
                            rounded-full
                            bg-red-500/10
                            border
                            border-red-500/20
                        "
                    >
                        <AlertTriangle
                            size={40}
                            className="text-red-400"
                        />
                    </div>

                </div>

                {/* Message */}

                <div className="space-y-2 text-center">

                    <h3
                        className="
                            text-xl
                            font-semibold
                            text-white
                        "
                    >
                        Delete Product?
                    </h3>

                    <p className="text-sm text-neutral-400">
                        Are you sure you want to delete
                    </p>

                    <p
                        className="
                            break-words
                            font-semibold
                            text-amber-400
                        "
                    >
                        {productName ?? "this product"}
                    </p>

                    <p className="text-sm text-neutral-500">
                        This action cannot be undone.
                    </p>

                </div>

                {/* Actions */}

                <div className="flex justify-end gap-3">

                    <button
                        type="button"
                        disabled={loading}
                        onClick={onClose}
                        className="
                            rounded-xl
                            border
                            border-neutral-700
                            px-5
                            py-2.5
                            text-sm
                            font-medium
                            text-neutral-300
                            transition
                            hover:bg-neutral-800
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={onConfirm}
                        className="
                            rounded-xl
                            bg-red-500
                            px-5
                            py-2.5
                            text-sm
                            font-semibold
                            text-white
                            transition
                            hover:bg-red-600
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >
                        {loading
                            ? "Deleting..."
                            : "Delete Product"}
                    </button>

                </div>

            </div>
        </ProductModal>
    );
};

export default DeleteConfirmationModal;