import { useCallback } from "react";
import { motion } from "framer-motion";

import CartHeader from "../components/CartHeader";
import CartLoading from "../components/CartLoading";
import CartTable from "../components/CartTable";
import CartSummary from "../components/CartSummary";

import {
    calculateSubtotal,
    calculateTax,
    calculateShipping,
    calculateGrandTotal,
} from "../cart.utils";

import CartEmpty from "../components/CartEmpty";

import { useCart } from "../hooks/useCart";

const CartPage = () => {

    const {
        cartItems,
        loading,
        error,
        refreshCart,
        removeItem,
        increaseQuantity,
        decreaseQuantity,
    } = useCart();

    /* -------------------------------------------------------------------------- */
    /*                           Order Calculations                               */
    /* -------------------------------------------------------------------------- */

    const subtotal = calculateSubtotal(cartItems);

    const tax = calculateTax(subtotal);

    const shipping = calculateShipping(subtotal);

    const total = calculateGrandTotal(
        subtotal,
        tax,
        shipping,
    );

    /* -------------------------------------------------------------------------- */
    /*                           Quantity Handlers                                */
    /* -------------------------------------------------------------------------- */

    const handleIncrease = useCallback(

        (id: number) => {

            const item = cartItems.find(
                (cart) => cart.id === id,
            );

            if (item) {
                increaseQuantity(item);
            }

        },

        [cartItems, increaseQuantity],

    );

    const handleDecrease = useCallback(

        (id: number) => {

            const item = cartItems.find(
                (cart) => cart.id === id,
            );

            if (item) {
                decreaseQuantity(item);
            }

        },

        [cartItems, decreaseQuantity],

    );

    /* -------------------------------------------------------------------------- */

    return (

        <motion.section
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.4,
            }}
            className="
        relative
        min-h-screen
        overflow-hidden
        border
        border-white/10
        bg-gradient-to-br
        from-[#120F0D]
        via-[#191512]
        to-[#0F0D0B]
        p-8
        shadow-[0_20px_80px_rgba(0,0,0,0.45)]
    "
        >

            {/* Top Left Glow */}

            <div
                className="
            absolute
            -left-44
            -top-44
            h-[420px]
            w-[420px]
            rounded-full
            bg-amber-500/10
            blur-[150px]
        "
            />

            {/* Bottom Right Glow */}

            <div
                className="
            absolute
            -bottom-48
            -right-44
            h-[480px]
            w-[480px]
            rounded-full
            bg-orange-500/10
            blur-[170px]
        "
            />

            {/* Center Glow */}

            <div
                className="
            absolute
            left-1/2
            top-1/2
            h-[280px]
            w-[280px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-amber-400/5
            blur-[120px]
        "
            />

            {/* Noise Overlay */}

            <div
                className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_65%)]
            opacity-80
            pointer-events-none
        "
            />

            {/* Content */}

            <div className="relative z-10 space-y-8">

                <CartHeader
                    totalItems={cartItems.length}
                    onRefresh={refreshCart}
                    isRefreshing={loading}
                />

                <div
                    className="
                grid
                items-start
                gap-8
                lg:grid-cols-[1fr_380px]
            "
                >

                    {loading ? (

                        <CartLoading />

                    ) : cartItems.length === 0 ? (

                        <CartEmpty />

                    ) : (

                        <CartTable
                            cartItems={cartItems}
                            error={error}
                            loading={loading}
                            onRetry={refreshCart}
                            onRemove={removeItem}
                            onIncrease={handleIncrease}
                            onDecrease={handleDecrease}
                        />

                    )}

                    <CartSummary
                        subtotal={subtotal}
                        tax={tax}
                        shipping={shipping}
                        total={total}
                    />

                </div>

            </div>

        </motion.section>
    );

};

export default CartPage;