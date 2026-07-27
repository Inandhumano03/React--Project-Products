import OrderRow from "./OrderRow";

import type{
    OrderTableProps,
} from "./orders.types";

const OrderTable = ({
    orders,
    loading = false,
    onView,
    onUpdateStatus,
}: OrderTableProps) => {

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-400">
                Loading orders...
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="py-20 text-center">
                <h3 className="text-xl font-semibold text-white">
                    No Orders Found
                </h3>

                <p className="mt-2 text-gray-400">
                    There are currently no orders available.
                </p>
            </div>
        );
    }

    return (

        <div className="overflow-x-auto rounded-2xl border border-[#2B2622]">

            <table className="min-w-full">

                <thead className="bg-[#1B1715]">

                    <tr>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Customer
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Order ID
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Items
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Total
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Order Status
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Payment
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Date
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-400">
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {orders.map((order) => (

                        <OrderRow
                            key={order.id}
                            order={order}
                            onView={onView}
                            onUpdateStatus={onUpdateStatus}
                        />

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default OrderTable;