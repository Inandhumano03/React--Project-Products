import DashboardCard from "../DashboardCard";

import LowStockItem from "./LowStockItem";

import {
    LOW_STOCK_PRODUCTS,
} from "./low-stock.utils";

import type{
    LowStockProps,
} from "./low-stock.types";

const LowStock = ({
    products = LOW_STOCK_PRODUCTS,
}: Partial<LowStockProps>) => {

    return (
        <DashboardCard
            title="Low Stock"
            subtitle="Products requiring attention"
        >

            <div className="space-y-4">

                {products.map((product) => (

                    <LowStockItem
                        key={product.id}
                        product={product}
                    />

                ))}

            </div>

        </DashboardCard>
    );
};

export default LowStock;