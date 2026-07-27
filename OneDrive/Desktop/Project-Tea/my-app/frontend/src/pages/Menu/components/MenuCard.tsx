import { motion } from "framer-motion";
import {
    ShoppingCart,
    Star,
    Tag,
    Heart,
    Eye,
    Clock3,
    Truck,
} from "lucide-react";
import { getImageView } from "../../../services/appwrite/image.service";
import type {
    MenuCardProps,
} from "../menu.types";

const MenuCard = ({
    product,
    onAddToCart,
    onClick,
}: MenuCardProps) => {

    const finalPrice =
        product.discount
            ? product.price -
            (product.price * product.discount) /
            100
            : product.price;

    const amountSaved =
        product.discount
            ? product.price - finalPrice
            : 0;

    const imageUrl =
        product.image
            ? getImageView(product.image).toString()
            : "/images/product-placeholder.png";

    return (

        <motion.article
            onClick={onClick}
            whileHover={{
                y: -12,
                scale: 1.02,
            }}
            transition={{
                duration: 0.35,
            }}
            className="
                group
                overflow-hidden
                rounded-[28px]
                border
                border-white/10
                bg-neutral-900/80
                backdrop-blur-xl
                shadow-xl
                transition-all
                duration-500
                hover:border-amber-500/40
                hover:shadow-[0_20px_60px_rgba(251,191,36,0.15)]
            "
        >

            {/* IMAGE */}

            <div className="relative h-72 overflow-hidden">

                {/* Image */}

                <img
                    src={imageUrl}
                    alt={product.productName}
                    className="
        h-full
        w-full
        object-cover
        transition-all
        duration-700
        group-hover:scale-110
    "
                    onError={(e) => {
                        e.currentTarget.src = "/images/product-placeholder.png";
                    }}
                />

                {/* Gradient */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Wishlist */}

                <button
                    className="
                        absolute
                        right-4
                        top-4
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-full
                        bg-white/10
                        backdrop-blur-xl
                        transition
                        hover:bg-red-500
                    "
                >
                    <Heart size={18} />
                </button>

                {/* Rating */}

                <div
                    className="
                        absolute
                        left-4
                        top-4
                        flex
                        items-center
                        gap-1
                        rounded-full
                        bg-black/50
                        px-3
                        py-1.5
                        backdrop-blur-xl
                    "
                >

                    <Star
                        size={15}
                        className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="text-sm font-semibold text-white">

                        {product.rating ?? 4.9}

                    </span>

                </div>

                {/* Category */}

                <div
                    className="
                        absolute
                        bottom-4
                        left-4
                        rounded-full
                        bg-amber-500
                        px-4
                        py-2
                        text-xs
                        font-semibold
                        text-black
                    "
                >
                    <div className="flex items-center gap-2">

                        <Tag size={14} />

                        {product.category}

                    </div>

                </div>

                {/* Quick View */}

                <motion.button

                    initial={{
                        opacity: 0,
                        y: 20,
                    }}

                    whileHover={{
                        scale: 1.05,
                    }}

                    className="
                        absolute
                        bottom-4
                        right-4
                        flex
                        items-center
                        gap-2
                        rounded-full
                        bg-white/10
                        px-4
                        py-2
                        text-sm
                        backdrop-blur-xl
                        opacity-0
                        transition-all
                        group-hover:opacity-100
                    "
                >

                    <Eye size={16} />

                    Quick View

                </motion.button>

            </div>

            {/* CONTENT */}

            <div className="space-y-5 p-6">

                {/* Name */}

                <div>

                    <h3 className="text-2xl font-bold text-white">

                        {product.productName}

                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-7 text-neutral-400">

                        {product.description}

                    </p>

                </div>

                {/* Info */}

                <div className="flex items-center justify-between text-sm">

                    <div className="flex items-center gap-2 text-green-400">

                        <Clock3 size={15} />

                        Fresh Today

                    </div>

                    <div className="flex items-center gap-2 text-neutral-400">

                        <Truck size={15} />

                        15 min

                    </div>

                </div>

                {/* Price */}

                <div>

                    <div className="flex items-center gap-3">

                        <span className="text-3xl font-bold text-amber-400">

                            ₹{finalPrice}

                        </span>

                        {product.discount && (

                            <span className="text-lg text-neutral-500 line-through">

                                ₹{product.price}

                            </span>

                        )}

                    </div>

                    {product.discount && (

                        <div className="mt-2 flex items-center gap-3">

                            <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">

                                {product.discount}% OFF

                            </span>

                            <span className="text-xs text-neutral-500">

                                Save ₹{amountSaved}

                            </span>

                        </div>

                    )}

                </div>

                {/* Button */}

                <button

                    onClick={() =>
                        onAddToCart?.(product)
                    }

                    className="
                        flex
                        w-full
                        items-center
                        justify-center
                        gap-3
                        rounded-2xl
                        bg-gradient-to-r
                        from-amber-500
                        to-orange-500
                        py-4
                        font-semibold
                        text-black
                        transition-all
                        duration-300
                        hover:scale-[1.02]
                        hover:shadow-xl
                        hover:shadow-amber-500/40
                    "
                >

                    <ShoppingCart size={20} />

                    Add to Cart

                </button>

            </div>

        </motion.article>

    );

};

export default MenuCard;