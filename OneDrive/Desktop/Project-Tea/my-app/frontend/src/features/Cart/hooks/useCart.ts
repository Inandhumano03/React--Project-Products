import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import {
    getCart,
    updateCart,
    removeCartItem,
    addOrUpdateCart,
} from "../../../services/cart.service";

import type {
    CartItem,
} from "../cart.types";

import type {
    AddToCartProduct,
} from "../../../../src/types/cart.types"; // Update this import to match your project

export const useCart = () => {

    const [cartItems, setCartItems] =
        useState<CartItem[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    /* -------------------------------------------------------------------------- */
    /*                               Fetch Cart                                   */
    /* -------------------------------------------------------------------------- */

    const fetchCart = useCallback(async () => {

        try {

            setLoading(true);

            setError(null);

            const response = await getCart();

            setCartItems(response);

        } catch (err: any) {
            console.error(err);

            if (err.response?.status === 401) {
                setLoading(false);
                return;
            }

            setError("Failed to load.");

            toast.error(
                err.response?.data?.message ??
                "Failed to load."
            );
        } finally {

            setLoading(false);

        }

    }, []);

    useEffect(() => {

        fetchCart();

    }, [fetchCart]);

    /* -------------------------------------------------------------------------- */
    /*                              Refresh Cart                                  */
    /* -------------------------------------------------------------------------- */

    const refreshCart = async () => {

        await fetchCart();

    };

    /* -------------------------------------------------------------------------- */
    /*                              Add To Cart                                   */
    /* -------------------------------------------------------------------------- */

    const addProductToCart = async (
        product: AddToCartProduct,
    ) => {

        try {

            const existingItem = cartItems.find(
                item => item.product.id === product.id,
            );

            if (existingItem) {

                await updateCart(
                    existingItem.id,
                    {
                        quantity:
                            existingItem.quantity + 1,
                    },
                );

                toast.success(
                    `${product.productName} quantity updated.`,
                );

            } else {

                await addOrUpdateCart({
                    productId: product.id,
                    quantity: 1,
                });

                toast.success(
                    `${product.productName} added to cart.`,
                );

            }

            await fetchCart();

        } catch (err) {

            console.error(err);

            toast.error(
                "Unable to add product.",
            );

        }

    };

    /* -------------------------------------------------------------------------- */
    /*                           Update Quantity                                  */
    /* -------------------------------------------------------------------------- */

    const updateQuantity = async (
        id: number,
        quantity: number,
    ) => {

        if (quantity < 1) {
            return;
        }

        console.log("Updating cart...");
        console.log("Cart ID:", id);
        console.log("New Quantity:", quantity);

        try {

            const response = await updateCart(
                id,
                {
                    quantity,
                },
            );

            console.log(
                "Update Response:",
                response,
            );

            await fetchCart();

            toast.success("Cart updated.");

        } catch (err) {

            console.error(
                "Update Error:",
                err,
            );

            toast.error(
                "Unable to update quantity.",
            );

        }

    };

    /* -------------------------------------------------------------------------- */
    /*                         Increase Quantity                                  */
    /* -------------------------------------------------------------------------- */

    const increaseQuantity = async (
        item: CartItem,
    ) => {

        await updateQuantity(
            item.id,
            item.quantity + 1,
        );

    };

    /* -------------------------------------------------------------------------- */
    /*                         Decrease Quantity                                  */
    /* -------------------------------------------------------------------------- */

    const decreaseQuantity = async (
        item: CartItem,
    ) => {

        if (item.quantity <= 1) {
            return;
        }

        await updateQuantity(
            item.id,
            item.quantity - 1,
        );

    };

    /* -------------------------------------------------------------------------- */
    /*                             Remove Item                                    */
    /* -------------------------------------------------------------------------- */

    const removeItem = async (
        id: number,
    ) => {

        try {

            await removeCartItem(id);

            setCartItems(previous =>
                previous.filter(
                    item => item.id !== id,
                ),
            );

            toast.success("Item removed.");

        } catch (err) {

            console.error(err);

            toast.error("Unable to remove item.");

        }

    };

    const getProductQuantity = (
        productId: number,
    ) => {

        const item = cartItems.find(
            cart => cart.product.id === productId,
        );

        return item?.quantity ?? 0;

    };

    /* -------------------------------------------------------------------------- */
    /*                              Cart Count                                    */
    /* -------------------------------------------------------------------------- */

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0,
    );
    /* -------------------------------------------------------------------------- */

    return {

        cartItems,

        loading,

        error,

        refreshCart,

        addProductToCart,

        updateQuantity,

        increaseQuantity,

        decreaseQuantity,

        removeItem,
        getProductQuantity,
        cartCount

    };

};
