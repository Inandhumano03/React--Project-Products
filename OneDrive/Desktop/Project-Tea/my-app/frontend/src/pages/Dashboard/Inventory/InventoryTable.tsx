import InventoryRow from "./InventoryRow";

import type{
    InventoryTableProps,
} from "./inventory.types";

const InventoryTable = ({
    inventory,
    loading = false,
    onView,
    onAdjustStock,
}: InventoryTableProps) => {

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-400">
                Loading inventory...
            </div>
        );
    }

    if (inventory.length === 0) {
        return (
            <div className="py-20 text-center">
                <h3 className="text-xl font-semibold text-white">
                    No Inventory Found
                </h3>

                <p className="mt-2 text-gray-400">
                    There are currently no inventory items.
                </p>
            </div>
        );
    }

    return (

        <div
            className="
                overflow-x-auto
                rounded-2xl
                border
                border-[#2B2622]
            "
        >

            <table className="min-w-full">

                <thead className="bg-[#1B1715]">

                    <tr>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Product
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            SKU
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Stock
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Unit Price
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Supplier
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Last Updated
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Status
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {inventory.map((item) => (

                        <InventoryRow
                            key={item.id}
                            item={item}
                            onView={onView}
                            onAdjustStock={onAdjustStock}
                        />

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default InventoryTable;
