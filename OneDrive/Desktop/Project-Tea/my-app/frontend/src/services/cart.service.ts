import api from "./api";

import type {
    CartItem,
    CartResponse,
    AddToCartPayload,
    UpdateCartPayload,
} from "../types/cart.types";

const CART_ENDPOINT = "/cart";

/* -------------------------------------------------------------------------- */
/*                                  Get Cart                                  */
/* -------------------------------------------------------------------------- */

export const getCart = async (): Promise<CartItem[]> => {

    const response =
        await api.get<CartResponse>(
            CART_ENDPOINT,
        );

    return response.data.carts;

};

/* -------------------------------------------------------------------------- */
/*                               Add To Cart                                  */
/* -------------------------------------------------------------------------- */

export const addToCart = async (
    payload: AddToCartPayload,
): Promise<CartItem> => {

    const response =
        await api.post<CartItem>(
            CART_ENDPOINT,
            payload,
        );

    return response.data;

};

/* -------------------------------------------------------------------------- */
/*                              Update Cart Item                              */
/* -------------------------------------------------------------------------- */

export const updateCart = async (
    id: number,
    payload: UpdateCartPayload,
): Promise<CartItem> => {

    const response =
        await api.put<CartItem>(
            `${CART_ENDPOINT}/${id}`,
            payload,
        );

    return response.data;

};

/* -------------------------------------------------------------------------- */
/*                             Remove Cart Item                               */
/* -------------------------------------------------------------------------- */

export const removeCartItem = async (
    id: number,
): Promise<void> => {

    await api.delete(
        `${CART_ENDPOINT}/${id}`,
    );

};

/* -------------------------------------------------------------------------- */
/*                         Find Product In Cart                               */
/* -------------------------------------------------------------------------- */

export const getCartItemByProductId = async (
    productId: number,
): Promise<CartItem | null> => {

    const cart = await getCart();

    return (
        cart.find(
            (item) => item.product.id === productId,
        ) ?? null
    );

};

/* -------------------------------------------------------------------------- */
/*                             Cart Item Count                                */
/* -------------------------------------------------------------------------- */

export const getCartCount = async (): Promise<number> => {

    const cart = await getCart();

    return cart.reduce(
        (total, item) => total + item.quantity,
        0,
    );

};

/* -------------------------------------------------------------------------- */
/*                        Add Or Increase Quantity                            */
/* -------------------------------------------------------------------------- */

export const addOrUpdateCart = async (
    payload: AddToCartPayload,
): Promise<CartItem> => {

    const existingItem =
        await getCartItemByProductId(
            payload.productId,
        );

    if (existingItem) {

        return updateCart(
            existingItem.id,
            {
                quantity:
                    existingItem.quantity +
                    payload.quantity,
            },
        );

    }

    return addToCart(payload);

};