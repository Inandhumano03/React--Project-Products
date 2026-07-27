import type {
    Product,
    ProductFilters,
} from "./product.types";
import { getImageView } from "../../../services/appwrite/image.service";
/* -------------------------------------------------------------------------- */
/*                              Product Categories                            */
/* -------------------------------------------------------------------------- */

export const PRODUCT_CATEGORIES = [
    "All",
    "Coffee",
    "Tea",
    "Desserts",
    "Beverages",
] as const;

/* -------------------------------------------------------------------------- */
/*                                Sort Options                                */
/* -------------------------------------------------------------------------- */

export const PRODUCT_SORT_OPTIONS = [
    {
        label: "Newest First",
        value: "latest",
    },
    {
        label: "Oldest First",
        value: "oldest",
    },
    {
        label: "Price: Low → High",
        value: "price-low",
    },
    {
        label: "Price: High → Low",
        value: "price-high",
    },
] as const;

/* -------------------------------------------------------------------------- */

export const DEFAULT_PRODUCT_FILTERS: ProductFilters = {
    search: "",
    category: "All",
    sortBy: "latest",
};

/* -------------------------------------------------------------------------- */

export const formatPrice = (
    price: number | string
) => `₹${Number(price).toFixed(2)}`;

export const formatDiscount = (
    discount?: number | string
) => `${Number(discount ?? 0)}% OFF`;

export const calculateDiscountPrice = (
    price: number | string,
    discount?: number | string
) => {
    const p = Number(price);
    const d = Number(discount ?? 0);

    return Number(
        (p - (p * d) / 100).toFixed(2)
    );
};

export const formatDate = (
    date?: string
) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }
    );
};

export const getProductImage = (
    image?: string | null
): string => {

    if (!image) {
        return "/images/product-placeholder.png";
    }

    return getImageView(image).toString();

};
/* -------------------------------------------------------------------------- */
/*                             Search Utility                                 */
/* -------------------------------------------------------------------------- */

export const filterProducts = (
    products: Product[],
    filters: ProductFilters
): Product[] => {
    let filtered = [...products];

    if (filters.search.trim()) {
        const keyword =
            filters.search.toLowerCase();

        filtered = filtered.filter(
            (product) =>
                product.productName
                    .toLowerCase()
                    .includes(keyword) ||
                product.category
                    .toLowerCase()
                    .includes(keyword)
        );
    }

    if (filters.category !== "All") {
        filtered = filtered.filter(
            (product) =>
                product.category ===
                filters.category
        );
    }

    switch (filters.sortBy) {
        case "latest":
            filtered.sort(
                (a, b) =>
                    new Date(
                        b.createdAt ?? ""
                    ).getTime() -
                    new Date(
                        a.createdAt ?? ""
                    ).getTime()
            );
            break;

        case "oldest":
            filtered.sort(
                (a, b) =>
                    new Date(
                        a.createdAt ?? ""
                    ).getTime() -
                    new Date(
                        b.createdAt ?? ""
                    ).getTime()
            );
            break;

        case "price-low":
            filtered.sort(
                (a, b) =>
                    Number(a.price) -
                    Number(b.price)
            );
            break;

        case "price-high":
            filtered.sort(
                (a, b) =>
                    Number(b.price) -
                    Number(a.price)
            );
            break;
    }

    return filtered;
};