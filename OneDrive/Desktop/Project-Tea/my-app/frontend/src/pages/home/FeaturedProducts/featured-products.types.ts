import type { ReactNode } from "react";
import type { Product } from "../../../types/product.types";

/* -------------------------------------------------------------------------- */
/*                                Categories                                  */
/* -------------------------------------------------------------------------- */

export type ProductCategory =
    | "Coffee"
    | "Tea"
    | "Dessert";

/* -------------------------------------------------------------------------- */
/*                                   Badge                                    */
/* -------------------------------------------------------------------------- */

export interface ProductBadge {

    text: string;

    color?: string;

}

/* -------------------------------------------------------------------------- */
/*                            Section Content                                 */
/* -------------------------------------------------------------------------- */

export interface FeaturedProductsContent {

    badge: string;

    title: string;

    subtitle: string;

    buttonText: string;

    buttonLink: string;

}

/* -------------------------------------------------------------------------- */
/*                               Category UI                                  */
/* -------------------------------------------------------------------------- */

export interface ProductCategoryConfig {

    icon: ReactNode;

    color: string;

}

/* -------------------------------------------------------------------------- */
/*                               Component Props                              */
/* -------------------------------------------------------------------------- */

export interface ProductCardProps {

    product: Product;

}

export interface ProductPriceProps {

    price: number;

    salePrice?: number;

}

export interface ProductRatingProps {

    rating: number;

    reviews: number;

}

export interface ProductActionsProps {

    onAddToCart?: () => void;

    onWishlist?: () => void;

}

export interface FeaturedProductsProps {

    products?: Product[];

}

/* -------------------------------------------------------------------------- */
/*                          Decorative Floating Icon                          */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {

    id: number;

    icon: ReactNode;

    className?: string;

}