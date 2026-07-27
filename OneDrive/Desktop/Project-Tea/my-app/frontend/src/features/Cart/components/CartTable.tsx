import CartItem from "./CartItem";

import type {
    CartItem as CartItemType,
} from "../cart.types";
interface CartTableProps {

    cartItems: CartItemType[];

    error?: string | null;

    loading?: boolean;

    onRetry?: () => void;

    onRemove?: (id: number) => void;

    onIncrease?: (id: number) => void;

    onDecrease?: (id: number) => void;

}

const CartTable = ({
    cartItems,
    error,
    loading = false,
    onRetry,
    onRemove,
    onIncrease,
    onDecrease,
}: CartTableProps) => {

    if (error) {

        return (

            <div
                className="
                    rounded-xl
                    border
                    border-red-800
                    bg-red-950/30
                    p-8
                    text-center
                "
            >

                <p
                    className="
                        text-red-400
                    "
                >
                    {error}
                </p>

                {onRetry && (

                    <button
                        onClick={onRetry}
                        className="
                            mt-5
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
                        Retry
                    </button>

                )}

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
                bg-[#171412]
            "
        >

            <table
                className="
                    min-w-full
                    divide-y
                    divide-[#2B2622]
                "
            >

                <thead>

                    <tr
                        className="
                            bg-[#1E1A17]
                        "
                    >

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Product
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Price
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Quantity
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Total
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody
                    className="
                        divide-y
                        divide-[#2B2622]
                    "
                >

                    {cartItems.map((item) => (

                        <CartItem
                            key={item.id}
                            item={item}
                            loading={loading}
                            onIncrease={onIncrease}
                            onDecrease={onDecrease}
                            onRemove={onRemove}
                        />

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default CartTable;