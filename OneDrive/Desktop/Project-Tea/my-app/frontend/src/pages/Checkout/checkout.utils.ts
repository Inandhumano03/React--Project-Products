import type {
    OrderItem,
    CheckoutSummary,
} from "./checkout.types";

/* -------------------------------------------------------------------------- */
/*                             Constants                                      */
/* -------------------------------------------------------------------------- */

export const TAX_RATE = 0.18; // 18%

export const SHIPPING_CHARGE = 99;

/* -------------------------------------------------------------------------- */
/*                           Calculate Subtotal                               */
/* -------------------------------------------------------------------------- */

export const calculateSubtotal = (
    items: OrderItem[],
): number => {

    return items.reduce(

        (total, item) => total + Number(item.totalPrice),

        0,

    );

};

/* -------------------------------------------------------------------------- */
/*                         Calculate Discount                                 */
/* -------------------------------------------------------------------------- */

export const calculateDiscount = (
    items: OrderItem[],
): number => {

    return items.reduce((total, item) => {

        const price = Number(item.product.price);

        const discount =
            Number(item.product.discount ?? 0);

        const quantity = Number(item.quantity);

        const discountAmount =
            (price * discount * quantity) / 100;

        return total + discountAmount;

    }, 0);

};

/* -------------------------------------------------------------------------- */
/*                              Calculate Tax                                 */
/* -------------------------------------------------------------------------- */

export const calculateTax = (
    subtotal: number,
): number => {

    return Number(
        (subtotal * TAX_RATE).toFixed(2),
    );

};

/* -------------------------------------------------------------------------- */
/*                         Calculate Shipping                                 */
/* -------------------------------------------------------------------------- */

export const calculateShipping = (
    subtotal: number,
): number => {

    if (subtotal <= 0) {

        return 0;

    }

    return SHIPPING_CHARGE;

};

/* -------------------------------------------------------------------------- */
/*                        Calculate Grand Total                               */
/* -------------------------------------------------------------------------- */

export const calculateGrandTotal = (
    subtotal: number,
    tax: number,
    shipping: number,
    discount: number,
): number => {

    return Number(
        (
            subtotal
            + tax
            + shipping
            - discount
        ).toFixed(2),
    );

};

/* -------------------------------------------------------------------------- */
/*                          Checkout Summary                                  */
/* -------------------------------------------------------------------------- */

export const calculateCheckoutSummary = (
    items: OrderItem[],
): CheckoutSummary => {

    const subtotal =
        calculateSubtotal(items);

    const discount =
        calculateDiscount(items);

    const tax =
        calculateTax(subtotal);

    const shipping =
        calculateShipping(subtotal);

    const grandTotal =
        calculateGrandTotal(
            subtotal,
            tax,
            shipping,
            discount,
        );

    return {

        subtotal,

        discount,

        tax,

        shipping,

        grandTotal,

    };

};

/* -------------------------------------------------------------------------- */
/*                           Format Currency                                  */
/* -------------------------------------------------------------------------- */

export const formatCurrency = (
    amount: number,
): string => {

    return `₹${amount.toFixed(2)}`;

};