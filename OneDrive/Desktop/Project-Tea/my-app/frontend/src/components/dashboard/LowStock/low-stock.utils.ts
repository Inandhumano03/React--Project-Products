import type{ LowStockProduct } from "./low-stock.types";

export const LOW_STOCK_PRODUCTS: LowStockProduct[] = [
    {
        id: 1,
        name: "Premium Arabica Coffee",
        category: "Coffee",
        stock: 5,
        maxStock: 50,
        status: "Critical",
    },
    {
        id: 2,
        name: "Green Tea",
        category: "Tea",
        stock: 12,
        maxStock: 50,
        status: "Low",
    },
    {
        id: 3,
        name: "Chocolate Brownie",
        category: "Dessert",
        stock: 18,
        maxStock: 40,
        status: "Low",
    },
    {
        id: 4,
        name: "Blueberry Muffin",
        category: "Dessert",
        stock: 7,
        maxStock: 30,
        status: "Critical",
    },
];

export const STATUS_STYLES = {
    Critical: {
        bg: "bg-red-500/10",
        text: "text-red-400",
    },

    Low: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-400",
    },

    Normal: {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
    },
};