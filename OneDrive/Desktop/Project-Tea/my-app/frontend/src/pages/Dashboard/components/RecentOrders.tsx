import {
    ArrowRight,
} from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";

import {
    RECENT_ORDERS,
} from "../dashboard.utils";

const getStatusStyles = (
    status: string
) => {

    switch (status) {

        case "Completed":

            return `
                bg-green-500/10
                text-green-400
                border
                border-green-500/20
            `;

        case "Pending":

            return `
                bg-amber-500/10
                text-amber-400
                border
                border-amber-500/20
            `;

        case "Cancelled":

            return `
                bg-red-500/10
                text-red-400
                border
                border-red-500/20
            `;

        default:

            return `
                bg-gray-500/10
                text-gray-400
            `;

    }

};

const RecentOrders = () => {

    return (

        <DashboardCard
            title="Recent Orders"
            subtitle="Latest customer orders"
        >

            <div className="space-y-4">

                {RECENT_ORDERS.map((order) => (

                    <div
                        key={order.id}
                        className="
                            flex
                            items-center
                            justify-between
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-4
                            transition
                            hover:border-amber-500/30
                        "
                    >

                        {/* Left */}

                        <div>

                            <h4
                                className="
                                    text-sm
                                    font-semibold
                                    text-white
                                "
                            >
                                {order.id}
                            </h4>

                            <p
                                className="
                                    mt-1
                                    text-sm
                                    text-gray-400
                                "
                            >
                                {order.customer}
                            </p>

                        </div>

                        {/* Amount */}

                        <div
                            className="
                                hidden
                                text-sm
                                font-medium
                                text-white
                                md:block
                            "
                        >
                            {order.amount}
                        </div>

                        {/* Status */}

                        <span
                            className={`
                                rounded-full
                                px-3
                                py-1
                                text-xs
                                font-medium
                                ${getStatusStyles(order.status)}
                            `}
                        >
                            {order.status}
                        </span>

                    </div>

                ))}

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

                View All Orders

                <ArrowRight size={16} />

            </button>

        </DashboardCard>

    );

};

export default RecentOrders;