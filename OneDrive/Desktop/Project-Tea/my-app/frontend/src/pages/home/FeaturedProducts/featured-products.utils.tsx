import {
    CakeSlice,
    Coffee,
    CupSoda,
    Sparkles,
} from "lucide-react";

import { ROUTES } from "../../../components/constants";

import type {
    FeaturedProductsContent,
    ProductCategory,
    ProductCategoryConfig,
    FloatingDecoration,
} from "./featured-products.types";

/* -------------------------------------------------------------------------- */
/*                             SECTION CONTENT                                */
/* -------------------------------------------------------------------------- */

export const FEATURED_PRODUCTS_CONTENT: FeaturedProductsContent = {
    badge: "Signature Collection",

    title: "Discover Our\nBest Sellers",

    subtitle:
        "Experience handcrafted coffee, premium teas, and delightful desserts made from carefully selected ingredients and served with passion.",

    buttonText: "View Full Menu",

    buttonLink: ROUTES.MENU,
};

/* -------------------------------------------------------------------------- */
/*                              CATEGORY CONFIG                               */
/* -------------------------------------------------------------------------- */

export const PRODUCT_CATEGORY_CONFIG: Record<
    ProductCategory,
    ProductCategoryConfig
> = {
    Coffee: {
        icon: <Coffee size={18} />,
        color: "bg-amber-500/15 text-amber-400",
    },

    Tea: {
        icon: <CupSoda size={18} />,
        color: "bg-green-500/15 text-green-400",
    },

    Dessert: {
        icon: <CakeSlice size={18} />,
        color: "bg-pink-500/15 text-pink-400",
    },
};

/* -------------------------------------------------------------------------- */
/*                            HELPER FUNCTIONS                                */
/* -------------------------------------------------------------------------- */

export const calculateDiscountPercentage = (
    price: number,
    salePrice?: number,
) => {

    if (!salePrice) {

        return null;

    }

    return Math.round(

        ((price - salePrice) / price) * 100,

    );

};

export const getCategoryConfig = (
    category: ProductCategory,
) => PRODUCT_CATEGORY_CONFIG[category];

/* -------------------------------------------------------------------------- */
/*                        DECORATIVE BACKGROUND ITEMS                         */
/* -------------------------------------------------------------------------- */

export const FEATURED_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,
        icon: <Sparkles size={24} />,
        className: "top-10 left-10",
    },

    {
        id: 2,
        icon: <Coffee size={22} />,
        className: "bottom-12 right-10",
    },
];