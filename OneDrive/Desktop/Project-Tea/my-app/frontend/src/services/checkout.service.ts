import api from "./api";

import type {
    DeliveryAddress,
    PaymentMethod,
    OrderItem,
    CheckoutSummary,
} from "../pages/Checkout/checkout.types";

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export interface PlaceOrderPayload {

    items: OrderItem[];

    deliveryAddress: DeliveryAddress;

    paymentMethod: PaymentMethod;

    summary: CheckoutSummary;

}

export interface OrderResponse {

    id: number;

    message: string;

}

/* -------------------------------------------------------------------------- */
/*                              API Endpoint                                  */
/* -------------------------------------------------------------------------- */

const CHECKOUT_ENDPOINT = "/orders";

/* -------------------------------------------------------------------------- */
/*                              Place Order                                   */
/* -------------------------------------------------------------------------- */

export const placeOrder = async (
    payload: PlaceOrderPayload,
): Promise<OrderResponse> => {

    const response =
        await api.post<OrderResponse>(
            CHECKOUT_ENDPOINT,
            payload,
        );

    return response.data;

};