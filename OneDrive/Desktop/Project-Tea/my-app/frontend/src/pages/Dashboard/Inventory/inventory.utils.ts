import type{
    InventoryItem,
    StockStatus,
} from "./inventory.types";

/* -------------------------------------------------------------------------- */
/*                               Mock Inventory                               */
/* -------------------------------------------------------------------------- */

export const INVENTORY: InventoryItem[] = [
    {
        id: 1,
        productName: "Classic Cappuccino",
        category: "Coffee",
        sku: "COF-001",
        stock: 85,
        minStock: 20,
        unitPrice: 220,
        supplier: "Brew Beans Pvt Ltd",
        lastUpdated: "2026-07-22",
        status: "In Stock",
    },
    {
        id: 2,
        productName: "Green Tea",
        category: "Tea",
        sku: "TEA-002",
        stock: 15,
        minStock: 20,
        unitPrice: 160,
        supplier: "Nature Tea Co",
        lastUpdated: "2026-07-21",
        status: "Low Stock",
    },
    {
        id: 3,
        productName: "Chocolate Brownie",
        category: "Dessert",
        sku: "DES-003",
        stock: 0,
        minStock: 10,
        unitPrice: 180,
        supplier: "Sweet Bakers",
        lastUpdated: "2026-07-20",
        status: "Out of Stock",
    },
    {
        id: 4,
        productName: "Espresso",
        category: "Coffee",
        sku: "COF-004",
        stock: 120,
        minStock: 30,
        unitPrice: 190,
        supplier: "Brew Beans Pvt Ltd",
        lastUpdated: "2026-07-22",
        status: "In Stock",
    },
];

/* -------------------------------------------------------------------------- */
/*                             Stock Badge Styles                             */
/* -------------------------------------------------------------------------- */

export const STOCK_STATUS_STYLES: Record<
    StockStatus,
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
/*                               Helper Arrays                                */
/* -------------------------------------------------------------------------- */

export const STOCK_STATUSES: StockStatus[] = [
    "In Stock",
    "Low Stock",
    "Out of Stock",
];

export const INVENTORY_CATEGORIES = [
    "Coffee",
    "Tea",
    "Dessert",
];

/* -------------------------------------------------------------------------- */
/*                             Helper Functions                               */
/* -------------------------------------------------------------------------- */

export const formatCurrency = (
    amount: number
): string => `₹${amount.toFixed(2)}`;

export const getStockPercentage = (
    stock: number,
    minStock: number
): number => {

    if (minStock <= 0) return 100;

    return Math.min(
        Math.round((stock / minStock) * 100),
        100
    );

};

export const getStockStatus = (
    stock: number,
    minStock: number
): StockStatus => {

    if (stock <= 0) {
        return "Out of Stock";
    }

    if (stock <= minStock) {
        return "Low Stock";
    }

    return "In Stock";

};