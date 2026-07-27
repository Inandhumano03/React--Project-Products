/* -------------------------------------------------------------------------- */
/*                           Delivery Address                                 */
/* -------------------------------------------------------------------------- */

export interface DeliveryAddress {

    fullName: string;

    phoneNumber: string;

    email: string;

    addressLine1: string;

    addressLine2?: string;

    city: string;

    state: string;

    pincode: string;

    landmark?: string;

    notes?: string;

}

/* -------------------------------------------------------------------------- */
/*                           Checkout Form                                    */
/* -------------------------------------------------------------------------- */

export interface CheckoutFormValues {

    deliveryAddress: DeliveryAddress;

    paymentMethod: PaymentMethod;

}

/* -------------------------------------------------------------------------- */
/*                           Product                                           */
/* -------------------------------------------------------------------------- */

export interface CheckoutProduct {

    id: number;

    productName: string;

    description: string;

    image?: string | null;

    category: string;

    price: number;

    discount?: number;

}

/* -------------------------------------------------------------------------- */
/*                           Order Item                                       */
/* -------------------------------------------------------------------------- */

export interface OrderItem {

    id: number;

    quantity: number;

    totalPrice: number;

    product: CheckoutProduct;

}

/* -------------------------------------------------------------------------- */
/*                          Order Summary                                     */
/* -------------------------------------------------------------------------- */

export interface CheckoutSummary {

    subtotal: number;

    discount: number;

    tax: number;

    shipping: number;

    grandTotal: number;

}

/* -------------------------------------------------------------------------- */
/*                         Payment Method                                     */
/* -------------------------------------------------------------------------- */

export type PaymentMethod =

    | "COD"

    | "ONLINE";

/* -------------------------------------------------------------------------- */
/*                         Checkout Page Props                                */
/* -------------------------------------------------------------------------- */

export interface CheckoutPageProps {

    items: OrderItem[];

    summary: CheckoutSummary;

}