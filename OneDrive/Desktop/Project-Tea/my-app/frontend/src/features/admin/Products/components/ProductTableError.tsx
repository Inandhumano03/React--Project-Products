import { AlertTriangle, RefreshCw } from "lucide-react";

interface ProductTableErrorProps {
    message?: string;
    onRetry?: () => void;
}

const ProductTableError = ({
    message = "Something went wrong while loading products.",
    onRetry,
}: ProductTableErrorProps) => {
    return (
        <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-red-500/20 bg-[#111827] px-6 text-center">

            <div className="mb-6 rounded-full bg-red-500/10 p-5">
                <AlertTriangle
                    size={42}
                    className="text-red-400"
                />
            </div>

            <h2 className="text-xl font-semibold text-white">
                Unable to Load Products
            </h2>

            <p className="mt-3 max-w-md text-gray-400">
                {message}
            </p>

            <button
                type="button"
                onClick={onRetry}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-medium text-black transition hover:bg-amber-400"
            >
                <RefreshCw size={18} />

                Retry
            </button>

        </div>
    );
};

export default ProductTableError;