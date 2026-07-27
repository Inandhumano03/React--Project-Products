import type {
    CartItem,
} from "./cart.types";

export const calculateSubtotal = (
    items: CartItem[]
) =>
    items.reduce(
        (sum, item) =>
            sum + Number(item.totalPrice),
        0
    );

export const calculateTax = (
    subtotal: number
) =>
    subtotal * 0.18;

export const calculateGrandTotal = (
    subtotal: number,
    tax: number,
    shipping = 0
) =>
    subtotal + tax + shipping;

export const getTotalItems = (
    items: CartItem[]
) =>
    items.reduce(
        (sum, item) =>
            sum + item.quantity,
        0
    );

export const calculateShipping = (
    subtotal: number,
): number => {

    return subtotal >= 1000
        ? 0
        : 99;

};