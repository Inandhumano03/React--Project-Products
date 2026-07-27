import { useEffect, useState } from "react";
import { X } from "lucide-react";

import type{
    UpdateOrderStatusModalProps,
    OrderStatus,
} from "./orders.types";

import {
    ORDER_STATUSES,
} from "./orders.utils";

const UpdateOrderStatusModal = ({
    open,
    order,
    onClose,
    onSubmit,
}: UpdateOrderStatusModalProps) => {

    const [status, setStatus] =
        useState<OrderStatus>("Pending");

    useEffect(() => {

        if (order) {
            setStatus(order.status);
        }

    }, [order]);

    if (!open || !order) return null;

    const handleSubmit = (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        onSubmit(status);

    };

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/60
                p-4
            "
        >

            <div
                className="
                    w-full
                    max-w-md
                    rounded-2xl
                    border
                    border-[#2B2622]
                    bg-[#171412]
                "
            >

                {/* Header */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-[#2B2622]
                        p-6
                    "
                >

                    <h2
                        className="
                            text-xl
                            font-semibold
                            text-white
                        "
                    >
                        Update Order Status
                    </h2>

                    <button
                        onClick={onClose}
                    >
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 p-6"
                >

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                text-gray-400
                            "
                        >
                            Order ID
                        </label>

                        <input
                            value={order.orderId}
                            readOnly
                            className="
                                w-full
                                rounded-lg
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-3
                                text-white
                            "
                        />

                    </div>

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                text-gray-400
                            "
                        >
                            Status
                        </label>

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(
                                    e.target
                                        .value as OrderStatus
                                )
                            }
                            className="
                                w-full
                                rounded-lg
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-3
                                text-white
                            "
                        >

                            {ORDER_STATUSES.map((item) => (

                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>

                            ))}

                        </select>

                    </div>

                    <div
                        className="
                            flex
                            justify-end
                            gap-3
                            pt-4
                        "
                    >

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                rounded-lg
                                border
                                border-[#2B2622]
                                px-5
                                py-2
                                text-white
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="
                                rounded-lg
                                bg-amber-500
                                px-5
                                py-2
                                font-medium
                                text-black
                                hover:bg-amber-400
                            "
                        >
                            Update Status
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default UpdateOrderStatusModal;