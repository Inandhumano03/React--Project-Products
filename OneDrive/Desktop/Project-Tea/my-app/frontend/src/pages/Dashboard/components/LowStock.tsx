import {
    AlertTriangle,
    ArrowRight,
    Package,
} from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";

import {
    LOW_STOCK_ITEMS,
} from "../dashboard.utils";

const MAX_STOCK = 20;

const LowStock = () => {

    return (

        <DashboardCard
            title="Low Stock"
            subtitle="Products that need restocking"
        >

            <div className="space-y-5">

                {LOW_STOCK_ITEMS.map((item) => {

                    const percentage = Math.min(
                        (item.quantity / MAX_STOCK) * 100,
                        100
                    );

                    const isCritical =
                        item.quantity <= 5;

                    return (

                        <div
                            key={item.id}
                            className="
                                rounded-xl
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-4
                                transition
                                hover:border-amber-500/40
                            "
                        >

                            {/* Top */}

                            <div
                                className="
                                    flex
                                    items-start
                                    justify-between
                                "
                            >

                                <div className="flex gap-3">

                                    <div
                                        className="
                                            rounded-lg
                                            bg-amber-500/10
                                            p-3
                                        "
                                    >

                                        <Package
                                            size={20}
                                            className="text-amber-400"
                                        />

                                    </div>

                                    <div>

                                        <h4
                                            className="
                                                text-sm
                                                font-semibold
                                                text-white
                                            "
                                        >
                                            {item.name}
                                        </h4>

                                        <p
                                            className="
                                                mt-1
                                                text-xs
                                                text-gray-400
                                            "
                                        >
                                            Remaining Stock
                                        </p>

                                    </div>

                                </div>

                                <div
                                    className={`
                                        flex
                                        items-center
                                        gap-1
                                        rounded-full
                                        px-3
                                        py-1
                                        text-xs
                                        font-semibold
                                        ${
                                            isCritical
                                                ? "bg-red-500/10 text-red-400"
                                                : "bg-amber-500/10 text-amber-400"
                                        }
                                    `}
                                >

                                    <AlertTriangle size={14} />

                                    {item.quantity} left

                                </div>

                            </div>

                            {/* Progress */}

                            <div className="mt-4">

                                <div
                                    className="
                                        h-2
                                        overflow-hidden
                                        rounded-full
                                        bg-[#2B2622]
                                    "
                                >

                                    <div
                                        style={{
                                            width: `${percentage}%`,
                                        }}
                                        className={`
                                            h-full
                                            rounded-full
                                            transition-all
                                            duration-500
                                            ${
                                                isCritical
                                                    ? "bg-red-500"
                                                    : "bg-amber-500"
                                            }
                                        `}
                                    />

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>

            {/* Footer */}

            <button
                className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    text-sm
                    font-medium
                    text-amber-400
                    transition
                    hover:text-amber-300
                "
            >

                View Inventory

                <ArrowRight size={16} />

            </button>

        </DashboardCard>

    );

};

export default LowStock;