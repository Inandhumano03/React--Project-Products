import { Search, X } from "lucide-react";

interface ProductSearchProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

const ProductSearch = ({
    value,
    onChange,
    placeholder = "Search products...",
}: ProductSearchProps) => {
    return (
        <div className="relative w-full max-w-md">

            <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="
                    h-11
                    w-full
                    rounded-xl
                    border
                    border-white/10
                    bg-[#111827]
                    pl-11
                    pr-11
                    text-white
                    placeholder:text-gray-500
                    outline-none
                    transition
                    focus:border-amber-500
                    focus:ring-2
                    focus:ring-amber-500/20
                "
            />

            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        rounded-md
                        p-1
                        text-gray-400
                        transition
                        hover:bg-white/10
                        hover:text-white
                    "
                >
                    <X size={16} />
                </button>
            )}

        </div>
    );
};

export default ProductSearch;