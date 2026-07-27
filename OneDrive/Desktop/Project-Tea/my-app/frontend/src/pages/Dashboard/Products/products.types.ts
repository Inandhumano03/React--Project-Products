import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                   Enums                                    */
/* -------------------------------------------------------------------------- */

export type ProductStatus =
    | "In Stock"
    | "Low Stock"
    | "Out of Stock";

export type ProductCategory =
    | "Coffee"
    | "Tea"
    | "Dessert"
    | "Snack"
    | "Beverage";

/* -------------------------------------------------------------------------- */
/*                                  Product                                   */
/* -------------------------------------------------------------------------- */

export interface Product {
    id: number;

    productName: string;

    description: string;

    category: ProductCategory;

    price: number;

    stock: number;

    image: string;

    status: ProductStatus;

    createdAt?: string;

    updatedAt?: string;
}

/* -------------------------------------------------------------------------- */
/*                                 Form Data                                  */
/* -------------------------------------------------------------------------- */

export interface ProductFormData {
    productName: string;

    description: string;

    category: ProductCategory;

    price: number;

    stock: number;

    image: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Filters                                  */
/* -------------------------------------------------------------------------- */

export interface ProductFilters {
    search: string;

    category: ProductCategory | "All";

    status: ProductStatus | "All";
}

/* -------------------------------------------------------------------------- */
/*                                   Sorting                                  */
/* -------------------------------------------------------------------------- */

export type ProductSortBy =
    | "latest"
    | "name"
    | "price"
    | "stock";

/* -------------------------------------------------------------------------- */
/*                              Table Components                              */
/* -------------------------------------------------------------------------- */

export interface ProductTableProps {
    products: Product[];

    loading?: boolean;

    onView: (product: Product) => void;

    onEdit: (product: Product) => void;

    onDelete: (product: Product) => void;
}

export interface ProductRowProps {
    product: Product;

    onView: (product: Product) => void;

    onEdit: (product: Product) => void;

    onDelete: (product: Product) => void;
}

/* -------------------------------------------------------------------------- */
/*                                   Modal                                    */
/* -------------------------------------------------------------------------- */

export interface ProductFormModalProps {
    open: boolean;

    mode: "add" | "edit";

    product?: Product | null;

    onClose: () => void;

    onSubmit: (data: ProductFormData) => void;
}

/* -------------------------------------------------------------------------- */
/*                              Details Drawer                                */
/* -------------------------------------------------------------------------- */

export interface ProductDetailsDrawerProps {
    open: boolean;

    product?: Product | null;

    onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/*                              Delete Dialog                                 */
/* -------------------------------------------------------------------------- */

export interface DeleteProductDialogProps {
    open: boolean;

    product?: Product | null;

    loading?: boolean;

    onClose: () => void;

    onDelete: (product: Product) => void;
}

/* -------------------------------------------------------------------------- */
/*                             Toolbar Component                              */
/* -------------------------------------------------------------------------- */

export interface ProductToolbarProps {
    filters: ProductFilters;

    sortBy: ProductSortBy;

    onSearchChange: (value: string) => void;

    onCategoryChange: (
        category: ProductCategory | "All"
    ) => void;

    onStatusChange: (
        status: ProductStatus | "All"
    ) => void;

    onSortChange: (
        sort: ProductSortBy
    ) => void;

    onAddProduct: () => void;
}

/* -------------------------------------------------------------------------- */
/*                              Generic Actions                               */
/* -------------------------------------------------------------------------- */

export interface ProductAction {
    label: string;

    icon?: ReactNode;

    onClick: () => void;
}