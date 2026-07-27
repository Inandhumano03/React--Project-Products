import { motion } from "framer-motion";
import {
    Coffee,
    Heart,
    Star,
} from "lucide-react";

import QuantitySelector from "./QuantitySelector";
import RemoveCartItemDialog from "./RemoveCartItemDialog";
import { getImageView } from "../../../services/appwrite/image.service";
import type {
    CartItem as CartItemType,
} from "../cart.types";

interface CartItemProps {

    item: CartItemType;

    loading?: boolean;

    onIncrease?: (id: number) => void;

    onDecrease?: (id: number) => void;

    onRemove?: (id: number) => Promise<void> | void;

}

const CartItem = ({
    item,
    loading = false,
    onIncrease,
    onDecrease,
    onRemove,
}: CartItemProps) => {
    const imageUrl =
        item.product.image
            ? getImageView(item.product.image).toString()
            : "/images/product-placeholder.png";

    return (

        <motion.tr
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.35,
            }}
            className="
                border-b
                border-white/5
                transition-all
                duration-300
                hover:bg-white/[0.03]
            "
        >
            {/* Product */}

            <td className="px-6 py-6">

                <div className="flex items-center gap-5">

                    <motion.div
                        whileHover={{
                            scale: 1.05,
                        }}
                        className="
                            relative
                            h-28
                            w-28
                            overflow-hidden
                            rounded-3xl
                            border
                            border-white/10
                            bg-[#1F1A17]
                            shadow-lg
                        "
                    >

                        {item.product.image ? (

                            <img
                                src={imageUrl}
                                alt={item.product.productName}
                                className="
        h-full
        w-full
        object-cover
        transition-transform
        duration-500
        hover:scale-110
    "
                                onError={(e) => {
                                    e.currentTarget.src = "/images/product-placeholder.png";
                                }}
                            />

                        ) : (

                            <div
                                className="
                                    flex
                                    h-full
                                    items-center
                                    justify-center
                                "
                            >

                                <Coffee
                                    size={46}
                                    className="text-amber-400"
                                />

                            </div>

                        )}

                        <button
                            className="
                                absolute
                                right-3
                                top-3
                                rounded-full
                                bg-black/40
                                p-2
                                text-white
                                backdrop-blur-xl
                                transition
                                hover:bg-red-500
                            "
                        >

                            <Heart size={15} />

                        </button>

                    </motion.div>

                    <div className="flex-1">

                        <span
                            className="
                                rounded-full
                                bg-amber-500/10
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                text-amber-400
                            "
                        >
                            {item.product.category}
                        </span>

                        <h3
                            className="
                                mt-3
                                text-xl
                                font-bold
                                text-white
                            "
                        >
                            {item.product.productName}
                        </h3>

                        <p
                            className="
                                mt-2
                                max-w-md
                                text-sm
                                leading-6
                                text-zinc-400
                                line-clamp-2
                            "
                        >
                            {item.product.description}
                        </p>

                        <div
                            className="
                                mt-4
                                flex
                                items-center
                                gap-2
                            "
                        >

                            {[...Array(5)].map((_, index) => (

                                <Star
                                    key={index}
                                    size={14}
                                    fill="#F59E0B"
                                    color="#F59E0B"
                                />

                            ))}

                            <span className="text-sm text-zinc-400">
                                Premium Blend
                            </span>

                        </div>

                    </div>

                </div>

            </td>

            {/* Price */}

            <td className="px-6 py-6 text-center">

                <div>

                    <p className="text-xs uppercase tracking-wider text-zinc-500">
                        Unit Price
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        ₹{Number(item.product.price).toFixed(2)}
                    </h3>

                </div>

            </td>

            {/* Quantity */}

            <td className="px-6 py-6 text-center">

                <QuantitySelector
                    quantity={item.quantity}
                    loading={loading}
                    onIncrease={() => {
                        console.log("CartItem +", item.id);
                        onIncrease?.(item.id);
                    }}
                    onDecrease={() => {
                        console.log("CartItem -", item.id);
                        onDecrease?.(item.id);
                    }}
                />

            </td>

            {/* Total */}

            <td className="px-6 py-6 text-center">

                <div>

                    <p className="text-xs uppercase tracking-wider text-zinc-500">
                        Total
                    </p>

                    <h3
                        className="
                            mt-2
                            text-2xl
                            font-bold
                            text-amber-400
                        "
                    >
                        ₹{Number(item.totalPrice).toFixed(2)}
                    </h3>

                </div>

            </td>

            {/* Remove */}

            <td className="px-6 py-6 text-center">

                <RemoveCartItemDialog
                    productName={item.product.productName}
                    onConfirm={() => onRemove?.(item.id)}
                />

            </td>

        </motion.tr>

    );

};

export default CartItem;