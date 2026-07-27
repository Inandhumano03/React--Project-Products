import type { ProductTab } from "./product-details.types";

/* -------------------------------------------------------------------------- */
/*                               Product Tabs                                 */
/* -------------------------------------------------------------------------- */

export const PRODUCT_TABS: ProductTab[] = [
    {
        label: "Description",
        id: "description",
    },
    {
        label: "Ingredients",
        id: "ingredients",
    },
    {
        label: "Nutrition",
        id: "nutrition",
    },
    {
        label: "Reviews",
        id: "reviews",
    },
];

/* -------------------------------------------------------------------------- */
/*                             Quantity Settings                              */
/* -------------------------------------------------------------------------- */

export const DEFAULT_QUANTITY = 1;

export const MIN_QUANTITY = 1;

export const MAX_QUANTITY = 10;

/* -------------------------------------------------------------------------- */
/*                             Product Defaults                               */
/* -------------------------------------------------------------------------- */

export const DEFAULT_RATING = 4.8;

export const DEFAULT_REVIEW_COUNT = 0;

/* -------------------------------------------------------------------------- */
/*                              Price Helpers                                 */
/* -------------------------------------------------------------------------- */

/**
 * Returns the discounted price.
 */
export const calculateDiscountedPrice = (
    price: number,
    discount = 0
): number => {
    if (!discount) {
        return price;
    }

    return Number(
        (
            price -
            (price * discount) / 100
        ).toFixed(2)
    );
};

/**
 * Returns the amount saved.
 */
export const calculateSavings = (
    price: number,
    discount = 0
): number => {
    if (!discount) {
        return 0;
    }

    return Number(
        (
            (price * discount) /
            100
        ).toFixed(2)
    );
};

/**
 * Formats currency.
 */
export const formatPrice = (
    value: number
): string => {
    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }
    ).format(value);
};

/* -------------------------------------------------------------------------- */
/*                              Rating Helpers                                */
/* -------------------------------------------------------------------------- */

export const getRating = (
    rating?: number
): number => {
    return rating ?? DEFAULT_RATING;
};

export const getReviewCount = (
    reviews?: unknown[]
): number => {
    return reviews?.length ??
        DEFAULT_REVIEW_COUNT;
};

/* -------------------------------------------------------------------------- */
/*                           Quantity Helpers                                 */
/* -------------------------------------------------------------------------- */

export const increaseQuantity = (
    quantity: number
): number => {
    return Math.min(
        quantity + 1,
        MAX_QUANTITY
    );
};

export const decreaseQuantity = (
    quantity: number
): number => {
    return Math.max(
        quantity - 1,
        MIN_QUANTITY
    );
};