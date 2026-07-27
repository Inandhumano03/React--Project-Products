import type { Product } from "../../types/product.types";

/* -------------------------------------------------------------------------- */
/*                              Product Gallery                               */
/* -------------------------------------------------------------------------- */

export interface ProductGalleryProps {
    images: string[];
}

/* -------------------------------------------------------------------------- */
/*                               Product Info                                 */
/* -------------------------------------------------------------------------- */

export interface ProductInfoProps {
    product: Product;
}

/* -------------------------------------------------------------------------- */
/*                              Product Price                                 */
/* -------------------------------------------------------------------------- */

export interface ProductPriceProps {
    price: number;
    discount?: number;
}

/* -------------------------------------------------------------------------- */
/*                           Quantity Selector                                */
/* -------------------------------------------------------------------------- */

export interface QuantitySelectorProps {
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
    min?: number;
    max?: number;
}

/* -------------------------------------------------------------------------- */
/*                           Add To Cart Section                              */
/* -------------------------------------------------------------------------- */

export interface AddToCartSectionProps {
    quantity: number;
    inStock: boolean;
    onAddToCart: () => void;
    onBuyNow: () => void;
    onWishlist?: () => void;
    showWishlist?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                Product Tabs                                */
/* -------------------------------------------------------------------------- */

export type ProductTabType =
    | "description"
    | "ingredients"
    | "nutrition"
    | "reviews";

export interface ProductTab {
    id: ProductTabType;
    label: string;
}

export interface ProductTabsProps {
    product: Product;
}

/* -------------------------------------------------------------------------- */
/*                             Related Products                               */
/* -------------------------------------------------------------------------- */

export interface RelatedProductsProps {
    products: Product[];
    title?: string;
    onProductClick?: (product: Product) => void;
}

/* -------------------------------------------------------------------------- */
/*                             Product Details                                */
/* -------------------------------------------------------------------------- */

export interface ProductDetailsState {
    product: Product | null;
    relatedProducts: Product[];
    quantity: number;
    loading: boolean;
    error: string | null;
}

export interface ProductReview {
    id: number;
    userName: string;
    rating: number;
    comment: string;
}
