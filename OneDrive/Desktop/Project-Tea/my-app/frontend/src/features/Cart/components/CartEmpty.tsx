import { motion } from "framer-motion";
import {
    ShoppingBag,
    Coffee,
    ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const CartEmpty = () => {

    const navigate = useNavigate();

    return (

        <motion.div
            initial={{
                opacity: 0,
                y: 30,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.5,
            }}
            className="
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-gradient-to-br
                from-[#1A1613]
                via-[#201B18]
                to-[#161311]
                p-16
                text-center
            "
        >

            {/* Background Blur */}

            <div
                className="
                    absolute
                    -left-20
                    -top-20
                    h-72
                    w-72
                    rounded-full
                    bg-amber-500/10
                    blur-[120px]
                "
            />

            <div
                className="
                    absolute
                    -bottom-20
                    -right-20
                    h-80
                    w-80
                    rounded-full
                    bg-orange-500/10
                    blur-[140px]
                "
            />

            <div
                className="
                    relative
                    z-10
                    flex
                    flex-col
                    items-center
                "
            >

                {/* Coffee Icon */}

                <motion.div
                    animate={{
                        y: [0, -8, 0],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 3,
                    }}
                    className="
                        flex
                        h-36
                        w-36
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-amber-400/20
                        bg-white/5
                        backdrop-blur-xl
                        shadow-[0_0_60px_rgba(245,158,11,0.15)]
                    "
                >

                    <Coffee
                        size={64}
                        className="text-amber-400"
                    />

                </motion.div>

                {/* Title */}

                <h2
                    className="
                        mt-10
                        text-5xl
                        font-extrabold
                        tracking-tight
                        text-white
                    "
                >
                    Your Cart is Empty
                </h2>

                {/* Subtitle */}

                <p
                    className="
                        mt-5
                        max-w-2xl
                        text-lg
                        leading-8
                        text-zinc-400
                    "
                >
                    Every great coffee journey starts with the first cup.
                    Explore our handcrafted coffee, premium teas, desserts,
                    and freshly baked delights waiting just for you.
                </p>

                {/* CTA */}

                <motion.button
                    whileHover={{
                        scale: 1.04,
                    }}
                    whileTap={{
                        scale: 0.96,
                    }}
                    onClick={() => navigate("/menu")}
                    className="
                        group
                        mt-12
                        inline-flex
                        items-center
                        gap-3
                        rounded-2xl
                        bg-gradient-to-r
                        from-amber-500
                        to-orange-500
                        px-8
                        py-4
                        text-lg
                        font-semibold
                        text-black
                        shadow-xl
                        shadow-amber-500/25
                        transition-all
                        duration-300
                        hover:shadow-amber-400/40
                    "
                >

                    <ShoppingBag size={22} />

                    Explore Our Menu

                    <ArrowRight
                        size={20}
                        className="
                            transition-transform
                            duration-300
                            group-hover:translate-x-1
                        "
                    />

                </motion.button>

                {/* Footer Text */}

                <p
                    className="
                        mt-6
                        text-sm
                        text-zinc-500
                    "
                >
                    Premium Coffee • Fresh Desserts • Fast Delivery
                </p>

            </div>

        </motion.div>

    );

};

export default CartEmpty;