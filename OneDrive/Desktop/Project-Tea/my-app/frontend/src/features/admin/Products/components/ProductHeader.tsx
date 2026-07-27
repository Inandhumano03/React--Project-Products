import { Plus } from "lucide-react";

interface ProductHeaderProps {
    title?: string;
    subtitle?: string;
    totalProducts: number;
    onAddProduct: () => void;
}

const ProductHeader = ({
    title = "Products",
    subtitle = "Manage your products, inventory and pricing.",
    totalProducts,
    onAddProduct,
}: ProductHeaderProps) => {
    return (
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    {title}
                </h1>

                <p className="mt-1 text-sm text-gray-400">
                    {subtitle}
                </p>

                <div className="mt-3 inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1">
                    <span className="text-sm font-medium text-amber-400">
                        {totalProducts} Products
                    </span>
                </div>
            </div>

            <button
                onClick={onAddProduct}
                className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-amber-500
                    px-5
                    py-3
                    font-medium
                    text-black
                    transition-all
                    duration-300
                    hover:bg-amber-400
                    hover:shadow-lg
                    hover:shadow-amber-500/30
                "
            >
                <Plus size={18} />

                Add Product
            </button>
        </div>
    );
};

export default ProductHeader;