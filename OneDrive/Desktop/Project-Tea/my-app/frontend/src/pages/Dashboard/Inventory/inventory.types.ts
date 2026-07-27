import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                   Enums                                    */
/* -------------------------------------------------------------------------- */

export type StockStatus =
    | "In Stock"
    | "Low Stock"
    | "Out of Stock";

/* -------------------------------------------------------------------------- */
/*                                  Inventory                                 */
/* -------------------------------------------------------------------------- */

export interface InventoryItem {
    id: number;

    productName: string;

    category: string;

    sku: string;

    stock: number;

    minStock: number;

    unitPrice: number;

    supplier: string;

    lastUpdated: string;

    status: StockStatus;
}

/* -------------------------------------------------------------------------- */
/*                                   Filters                                  */
/* -------------------------------------------------------------------------- */

export interface InventoryFilters {
    search: string;

    status: StockStatus | "All";

    category: string | "All";
}

/* -------------------------------------------------------------------------- */
/*                                   Sorting                                  */
/* -------------------------------------------------------------------------- */

export type InventorySortBy =
    | "name"
    | "stock"
    | "price"
    | "latest";

/* -------------------------------------------------------------------------- */
/*                              Table Components                              */
/* -------------------------------------------------------------------------- */

export interface InventoryTableProps {
    inventory: InventoryItem[];

    loading?: boolean;

    onView: (
        item: InventoryItem
    ) => void;

    onAdjustStock: (
        item: InventoryItem
    ) => void;
}

export interface InventoryRowProps {
    item: InventoryItem;

    onView: (
        item: InventoryItem
    ) => void;

    onAdjustStock: (
        item: InventoryItem
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                              Details Drawer                                */
/* -------------------------------------------------------------------------- */

export interface LowStockDrawerProps {
    open: boolean;

    item?: InventoryItem | null;

    onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/*                             Stock Adjustment                               */
/* -------------------------------------------------------------------------- */

export interface StockAdjustmentModalProps {
    open: boolean;

    item?: InventoryItem | null;

    onClose: () => void;

    onSubmit: (
        quantity: number
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                               Toolbar Types                                */
/* -------------------------------------------------------------------------- */

export interface InventoryToolbarProps {
    filters: InventoryFilters;

    sortBy: InventorySortBy;

    onSearchChange: (
        value: string
    ) => void;

    onStatusChange: (
        status: StockStatus | "All"
    ) => void;

    onCategoryChange: (
        category: string | "All"
    ) => void;

    onSortChange: (
        sort: InventorySortBy
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                                   Actions                                  */
/* -------------------------------------------------------------------------- */

export interface InventoryAction {
    label: string;

    icon?: ReactNode;

    onClick: () => void;
}