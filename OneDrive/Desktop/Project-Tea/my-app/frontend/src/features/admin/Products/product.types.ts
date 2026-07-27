import type { ReactNode } from "react";

import type {
    Product as BaseProduct,
} from "../../../types/product.types";

import type {
    ProductFormValues,
} from "./product.schema";

/* -------------------------------------------------------------------------- */
/*                               Product Entity                               */
/* -------------------------------------------------------------------------- */

export interface Product extends BaseProduct {
    createdBy?: number;

    updatedBy?: number;

    createdAt?: string;

    updatedAt?: string;
}

/* -------------------------------------------------------------------------- */
/*                           API Response Interfaces                          */
/* -------------------------------------------------------------------------- */

export interface ProductsResponse {
    products: Product[];
}

export interface ProductResponse {
    product: Product;
}

/* -------------------------------------------------------------------------- */
/*                            Create Product Payload                          */
/* -------------------------------------------------------------------------- */

export interface CreateProductPayload {
    productName: string;

    description: string;

    category: string;

    price: number;

    discount?: number;

}

/* -------------------------------------------------------------------------- */
/*                            Update Product Payload                          */
/* -------------------------------------------------------------------------- */

export interface UpdateProductPayload
    extends Partial<CreateProductPayload> {}

/* -------------------------------------------------------------------------- */
/*                               Filter Types                                 */
/* -------------------------------------------------------------------------- */

export type ProductSortOption =
    | "latest"
    | "oldest"
    | "price-low"
    | "price-high";

export interface ProductFilters {
    search: string;

    category: string;

    sortBy: ProductSortOption;
}

/* -------------------------------------------------------------------------- */
/*                              Product Form                                  */
/* -------------------------------------------------------------------------- */

export interface ProductFormProps {
    defaultValues?: ProductFormValues;

    /**
     * Existing image URL displayed while editing.
     * File inputs cannot be pre-filled, so this is used only for preview.
     */
    previewUrl?: string;

    loading?: boolean;

    onSubmit: (
        values: ProductFormValues
    ) => void | Promise<void>;
}

/* -------------------------------------------------------------------------- */
/*                              Product Modal                                 */
/* -------------------------------------------------------------------------- */

export interface ProductModalProps {
    open: boolean;

    title: string;

    children: ReactNode;

    onClose: () => void;

    footer?: ReactNode;

    size?: "sm" | "md" | "lg" | "xl";
}

/* -------------------------------------------------------------------------- */
/*                      Delete Confirmation Modal                             */
/* -------------------------------------------------------------------------- */

export interface DeleteConfirmationModalProps {
    open: boolean;

    loading?: boolean;

    /**
     * Display name of the product being deleted.
     */
    productName?: string;

    onClose: () => void;

    onConfirm: () => void | Promise<void>;
}

/* -------------------------------------------------------------------------- */
/*                              Product Table                                 */
/* -------------------------------------------------------------------------- */

export interface ProductTableProps {
    products: Product[];

    isLoading?: boolean;

    error?: string | null;

    onRetry?: () => void;

    onAddProduct?: () => void;

    onView?: (product: Product) => void;

    onEdit?: (product: Product) => void;

    onDelete?: (product: Product) => void;
}

/* -------------------------------------------------------------------------- */
/*                           Product Pagination                               */
/* -------------------------------------------------------------------------- */

export interface ProductPaginationProps {
    currentPage: number;

    totalPages: number;

    pageSize?: number;

    onPageChange: (page: number) => void;

    onPageSizeChange?: (
        size: number
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                           Product Image Upload                             */
/* -------------------------------------------------------------------------- */

export interface ProductImageUploadProps {
    value?: File;

    /**
     * Existing image URL (used in edit mode).
     */
    previewUrl?: string;

    onChange: (
        file?: File
    ) => void;

    error?: string;
}

/* -------------------------------------------------------------------------- */
/*                              Product Modal Mode                            */
/* -------------------------------------------------------------------------- */

export type ProductModalMode =
    | "create"
    | "edit";