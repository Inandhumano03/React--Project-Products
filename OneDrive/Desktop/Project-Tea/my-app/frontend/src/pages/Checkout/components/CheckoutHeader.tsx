import { motion } from "framer-motion";
import {
    ArrowLeft,
    ShieldCheck,
    ShoppingCart,
    CreditCard,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const CheckoutHeader = () => {

    const navigate = useNavigate();

    return (

        <motion.header

            initial={{
                opacity: 0,
                y: -20,
            }}

            animate={{
                opacity: 1,
                y: 0,
            }}

            transition={{
                duration: 0.4,
            }}

            className="space-y-8"

        >

            {/* ------------------------------------------------------------------ */}
            {/* Top Row                                                            */}
            {/* ------------------------------------------------------------------ */}

            <div className="flex items-center justify-between">

                <button

                    type="button"

                    onClick={() => navigate("/cart")}

                    className="
                        flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-5
                        py-3
                        text-sm
                        font-medium
                        text-white
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:border-amber-500/40
                        hover:bg-amber-500/10
                        hover:text-amber-400
                    "

                >

                    <ArrowLeft size={18} />

                    Back to Cart

                </button>

                <div
                    className="
                        flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-green-500/20
                        bg-green-500/10
                        px-4
                        py-2
                        text-sm
                        font-semibold
                        text-green-400
                    "
                >

                    <ShieldCheck size={18} />

                    Secure Checkout

                </div>

            </div>

            {/* ------------------------------------------------------------------ */}
            {/* Title                                                              */}
            {/* ------------------------------------------------------------------ */}

            <div className="space-y-3 text-center">

                <h1
                    className="
                        text-4xl
                        font-bold
                        text-white
                        md:text-5xl
                    "
                >
                    Checkout
                </h1>

                <p
                    className="
                        mx-auto
                        max-w-2xl
                        text-zinc-400
                    "
                >
                    Review your order, enter your delivery
                    details, and complete your purchase
                    securely.
                </p>

            </div>

            {/* ------------------------------------------------------------------ */}
            {/* Progress Indicator                                                 */}
            {/* ------------------------------------------------------------------ */}

            <div
                className="
                    mx-auto
                    flex
                    max-w-xl
                    items-center
                    justify-between
                "
            >

                {/* Cart */}

                <div className="flex flex-col items-center gap-2">

                    <div
                        className="
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-full
                            bg-green-500
                            text-black
                        "
                    >
                        <ShoppingCart size={22} />
                    </div>

                    <span
                        className="
                            text-sm
                            font-medium
                            text-white
                        "
                    >
                        Cart
                    </span>

                </div>

                {/* Line */}

                <div
                    className="
                        h-1
                        flex-1
                        bg-amber-500
                    "
                />

                {/* Checkout */}

                <div className="flex flex-col items-center gap-2">

                    <div
                        className="
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-full
                            bg-amber-500
                            text-black
                        "
                    >
                        <CreditCard size={22} />
                    </div>

                    <span
                        className="
                            text-sm
                            font-semibold
                            text-amber-400
                        "
                    >
                        Checkout
                    </span>

                </div>

                {/* Line */}

                <div
                    className="
                        h-1
                        flex-1
                        bg-white/10
                    "
                />

                {/* Payment */}

                <div className="flex flex-col items-center gap-2">

                    <div
                        className="
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-full
                            bg-white/5
                            text-zinc-500
                        "
                    >
                        <ShieldCheck size={22} />
                    </div>

                    <span
                        className="
                            text-sm
                            text-zinc-500
                        "
                    >
                        Payment
                    </span>

                </div>

            </div>

        </motion.header>

    );

};

export default CheckoutHeader;