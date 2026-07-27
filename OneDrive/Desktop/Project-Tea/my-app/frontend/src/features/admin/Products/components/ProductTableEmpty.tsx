import { PackageOpen, Plus } from "lucide-react";

interface ProductTableEmptyProps {
    title?: string;
    description?: string;
    onAddProduct?: () => void;
}

const ProductTableEmpty = ({
    title = "No Products Found",
    description = "There are no products available yet. Start by adding your first product.",
    onAddProduct,
}: ProductTableEmptyProps) => {
    return (
        <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111827] px-6 text-center">

            <div className="mb-6 rounded-full bg-amber-500/10 p-5">
                <PackageOpen
                    size={44}
                    className="text-amber-400"
                />
            </div>

            <h2 className="text-2xl font-semibold text-white">
                {title}
            </h2>

            <p className="mt-3 max-w-md text-gray-400">
                {description}
            </p>

            <button
                type="button"
                onClick={onAddProduct}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-medium text-black transition hover:bg-amber-400"
            >
                <Plus size={18} />
                Add Product
            </button>

        </div>
    );
};

export default ProductTableEmpty;