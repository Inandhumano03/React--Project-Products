import { useEffect, useState } from "react";
import { X } from "lucide-react";

import type{
    StockAdjustmentModalProps,
} from "./inventory.types";

const StockAdjustmentModal = ({
    open,
    item,
    onClose,
    onSubmit,
}: StockAdjustmentModalProps) => {

    const [quantity, setQuantity] =
        useState(0);

    useEffect(() => {

        if (item) {
            setQuantity(item.stock);
        }

    }, [item]);

    if (!open || !item) return null;

    const handleSubmit = (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        onSubmit(quantity);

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
                        Adjust Stock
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

                        <label className="mb-2 block text-sm text-gray-400">
                            Product
                        </label>

                        <input
                            value={item.productName}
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

                        <label className="mb-2 block text-sm text-gray-400">
                            Current Stock
                        </label>

                        <input
                            value={item.stock}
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

                        <label className="mb-2 block text-sm text-gray-400">
                            Updated Stock
                        </label>

                        <input
                            type="number"
                            min={0}
                            value={quantity}
                            onChange={(e) =>
                                setQuantity(
                                    Number(e.target.value)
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
                                outline-none
                                focus:border-amber-500
                            "
                        />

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
                                transition
                                hover:bg-[#24201D]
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
                                transition
                                hover:bg-amber-400
                            "
                        >
                            Save Changes
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default StockAdjustmentModal;