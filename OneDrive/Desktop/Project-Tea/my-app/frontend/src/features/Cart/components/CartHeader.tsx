import {
    ArrowLeft,
    RefreshCw,
    ShoppingBag,
    Coffee,
    Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface CartHeaderProps {
    totalItems: number;
    onRefresh?: () => void;
    isRefreshing?: boolean;
}

const CartHeader = ({
    totalItems,
    onRefresh,
    isRefreshing = false,
}: CartHeaderProps) => {

    const navigate = useNavigate();

    return (

        <motion.div
            initial={{
                opacity: 0,
                y: -30,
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
                from-[#181310]
                via-[#211A16]
                to-[#120F0D]
                p-8
                shadow-2xl
            "
        >

            {/* Background Glow */}

            <div
                className="
                    absolute
                    -left-28
                    -top-24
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
                    right-0
                    top-0
                    h-80
                    w-80
                    rounded-full
                    bg-orange-500/10
                    blur-[140px]
                "
            />

            <div className="relative z-10">

                {/* Top Row */}

                <div
                    className="
                        mb-8
                        flex
                        items-center
                        justify-between
                    "
                >

                    <button
                        onClick={() => navigate("/menu")}
                        className="
                            group
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            border
                            border-white/10
                            bg-white/5
                            px-5
                            py-2.5
                            text-sm
                            font-medium
                            text-amber-300
                            backdrop-blur-xl
                            transition-all
                            duration-300
                            hover:border-amber-400/40
                            hover:bg-amber-500/10
                        "
                    >

                        <ArrowLeft
                            size={18}
                            className="
                                transition-transform
                                group-hover:-translate-x-1
                            "
                        />

                        Continue Shopping

                    </button>

                    {onRefresh && (

                        <motion.button
                            whileHover={{
                                scale: 1.05,
                            }}
                            whileTap={{
                                scale: 0.95,
                            }}
                            onClick={onRefresh}
                            disabled={isRefreshing}
                            className="
                                inline-flex
                                items-center
                                gap-3
                                rounded-2xl
                                bg-gradient-to-r
                                from-amber-500
                                to-orange-500
                                px-6
                                py-3
                                font-semibold
                                text-black
                                shadow-xl
                                shadow-amber-500/30
                                transition-all
                            "
                        >

                            <RefreshCw
                                size={18}
                                className={
                                    isRefreshing
                                        ? "animate-spin"
                                        : ""
                                }
                            />

                            Refresh

                        </motion.button>

                    )}

                </div>

                {/* Hero */}

                <div
                    className="
                        flex
                        flex-col
                        gap-8
                        lg:flex-row
                        lg:items-center
                        lg:justify-between
                    "
                >

                    {/* Left */}

                    <div
                        className="
                            flex
                            items-center
                            gap-6
                        "
                    >

                        <motion.div
                            animate={{
                                y: [0, -6, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                            }}
                            className="
                                flex
                                h-20
                                w-20
                                items-center
                                justify-center
                                rounded-3xl
                                border
                                border-amber-400/20
                                bg-white/5
                                backdrop-blur-xl
                                shadow-[0_0_40px_rgba(245,158,11,.18)]
                            "
                        >

                            <ShoppingBag
                                size={38}
                                className="text-amber-400"
                            />

                        </motion.div>

                        <div>

                            <div
                                className="
                                    mb-2
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-full
                                    border
                                    border-amber-400/20
                                    bg-amber-500/10
                                    px-4
                                    py-1
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-widest
                                    text-amber-300
                                "
                            >

                                <Sparkles size={14} />

                                Premium Coffee Cart

                            </div>

                            <h1
                                className="
                                    text-5xl
                                    font-extrabold
                                    tracking-tight
                                    text-white
                                "
                            >
                                My Cart
                            </h1>

                            <p
                                className="
                                    mt-3
                                    max-w-xl
                                    text-lg
                                    leading-7
                                    text-zinc-400
                                "
                            >
                                Review your freshly selected coffee,
                                handcrafted beverages and delicious desserts
                                before checkout.
                            </p>

                        </div>

                    </div>

                    {/* Stats */}

                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-4
                        "
                    >

                        <div
                            className="
                                rounded-2xl
                                border
                                border-white/10
                                bg-white/5
                                p-5
                                backdrop-blur-xl
                            "
                        >

                            <p className="text-sm text-zinc-400">
                                Cart Items
                            </p>

                            <h3
                                className="
                                    mt-2
                                    text-3xl
                                    font-bold
                                    text-white
                                "
                            >
                                {totalItems}
                            </h3>

                        </div>

                        <div
                            className="
                                rounded-2xl
                                border
                                border-white/10
                                bg-white/5
                                p-5
                                backdrop-blur-xl
                            "
                        >

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    text-amber-400
                                "
                            >

                                <Coffee size={18} />

                                <span className="text-sm">
                                    Freshly Brewed
                                </span>

                            </div>

                            <p
                                className="
                                    mt-2
                                    text-lg
                                    font-semibold
                                    text-white
                                "
                            >
                                Ready to Checkout
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

export default CartHeader;