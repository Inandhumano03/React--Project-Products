export type StockStatus =
    | "Critical"
    | "Low"
    | "Normal";

export interface LowStockProduct {
    id: number;

    name: string;

    category: string;

    stock: number;

    maxStock: number;

    status: StockStatus;
}

export interface LowStockProps {
    products?: LowStockProduct[];
}