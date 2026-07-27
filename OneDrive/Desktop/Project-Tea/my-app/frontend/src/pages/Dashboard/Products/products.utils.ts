import type{
    Product,
    ProductCategory,
    ProductStatus,
} from "./products.types";

/* -------------------------------------------------------------------------- */
/*                              Mock Product Data                             */
/* -------------------------------------------------------------------------- */

export const PRODUCTS: Product[] = [
    {
        id: 1,
        productName: "Cappuccino",
        description: "Freshly brewed cappuccino.",
        category: "Coffee",
        price: 180,
        stock: 35,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
        status: "In Stock",
    },
    {
        id: 2,
        productName: "Green Tea",
        description: "Organic green tea.",
        category: "Tea",
        price: 120,
        stock: 8,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574",
        status: "Low Stock",
    },
    {
        id: 3,
        productName: "Chocolate Brownie",
        description: "Soft chocolate brownie.",
        category: "Dessert",
        price: 150,
        stock: 0,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
        status: "Out of Stock",
    },
];

/* -------------------------------------------------------------------------- */
/*                               Categories                                   */
/* -------------------------------------------------------------------------- */

export const PRODUCT_CATEGORIES: ProductCategory[] = [
    "Coffee",
    "Tea",
    "Dessert",
    "Snack",
    "Beverage",
];

/* -------------------------------------------------------------------------- */
/*                               Status Styles                                */
/* -------------------------------------------------------------------------- */

export const STATUS_STYLES: Record<
    ProductStatus,
    {
        bg: string;
        text: string;
    }
> = {
    "In Stock": {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
    },

    "Low Stock": {
        bg: "bg-yellow-500/10",
        text: "text-yellow-400",
    },

    "Out of Stock": {
        bg: "bg-red-500/10",
        text: "text-red-400",
    },
};

/* -------------------------------------------------------------------------- */
/*                             Helper Functions                               */
/* -------------------------------------------------------------------------- */

export const getProductStatus = (
    stock: number
): ProductStatus => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 10) return "Low Stock";
    return "In Stock";
};

export const formatPrice = (
    price: number
): string => `₹${price.toFixed(2)}`;

/* -------------------------------------------------------------------------- */
/*                           Default Form Values                              */
/* -------------------------------------------------------------------------- */

export const DEFAULT_PRODUCT = {
    productName: "",
    description: "",
    category: "Coffee" as ProductCategory,
    price: 0,
    stock: 0,
    image: "",
};