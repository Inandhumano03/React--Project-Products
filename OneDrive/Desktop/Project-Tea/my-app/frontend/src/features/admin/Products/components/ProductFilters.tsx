import { RotateCcw } from "lucide-react";

import {
    DEFAULT_PRODUCT_FILTERS,
    PRODUCT_CATEGORIES,
    PRODUCT_SORT_OPTIONS,
} from "../product.utils";

import type {
    ProductFilters as ProductFiltersType,
} from "../product.types";

interface ProductFiltersProps {
    filters: ProductFiltersType;
    onChange: (filters: ProductFiltersType) => void;
}

const ProductFilters = ({
    filters,
    onChange,
}: ProductFiltersProps) => {
    const updateFilter = <
        K extends keyof ProductFiltersType
    >(
        key: K,
        value: ProductFiltersType[K]
    ) => {
        onChange({
            ...filters,
            [key]: value,
        });
    };

    const resetFilters = () => {
        onChange({
            ...DEFAULT_PRODUCT_FILTERS,
            search: filters.search,
        });
    };

    return (
        <div className="flex flex-wrap items-center gap-3">

            {/* Category */}

            <select
                value={filters.category}
                onChange={(e) =>
                    updateFilter(
                        "category",
                        e.target.value
                    )
                }
                className="
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    px-4
                    py-2.5
                    text-sm
                    text-white
                    backdrop-blur-xl
                    focus:border-amber-500
                    focus:outline-none
                "
            >
                {PRODUCT_CATEGORIES.map((category) => (
                    <option
                        key={category}
                        value={category}
                        className="bg-neutral-900"
                    >
                        {category}
                    </option>
                ))}
            </select>

            {/* Sort */}

            <select
                value={filters.sortBy}
                onChange={(e) =>
                    updateFilter(
                        "sortBy",
                        e.target.value as ProductFiltersType["sortBy"]
                    )
                }
                className="
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    px-4
                    py-2.5
                    text-sm
                    text-white
                    backdrop-blur-xl
                    focus:border-amber-500
                    focus:outline-none
                "
            >
                {PRODUCT_SORT_OPTIONS.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        className="bg-neutral-900"
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            {/* Reset */}

            <button
                type="button"
                onClick={resetFilters}
                className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    px-4
                    py-2.5
                    text-sm
                    text-gray-300
                    transition-all
                    hover:border-amber-500
                    hover:text-amber-400
                "
            >
                <RotateCcw size={16} />
                Reset
            </button>

        </div>
    );
};

export default ProductFilters;