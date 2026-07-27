import { useEffect, useMemo, useState } from "react";
import {
    FormProvider,
    useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import CheckoutHeader from "./components/CheckoutHeader";
import DeliveryForm from "./components/DeliveryForm";
import PaymentMethod from "./components/PaymentMethod";
import OrderSummary from "./components/OrderSummary";

import {
    calculateCheckoutSummary,
} from "./checkout.utils";

import type {
    CheckoutFormValues,
    OrderItem,
} from "./checkout.types";

import {
    checkoutSchema,
    DEFAULT_CHECKOUT_VALUES,
} from "../Checkout/checkout.schema";

import {
    getCart,
} from "../../services/cart.service";

import {
    placeOrder,
} from "../../services/checkout.service";

const Checkout = () => {

    /* -------------------------------------------------------------------------- */
    /* State                                                                       */
    /* -------------------------------------------------------------------------- */

    const [items, setItems] =
        useState<OrderItem[]>([]);

    const [loading, setLoading] =
        useState(false);

    const [pageLoading, setPageLoading] =
        useState(true);

    /* -------------------------------------------------------------------------- */
    /* React Hook Form                                                             */
    /* -------------------------------------------------------------------------- */

    const methods =
        useForm<CheckoutFormValues>({

            resolver:
                zodResolver(checkoutSchema),

            defaultValues:
                DEFAULT_CHECKOUT_VALUES,

            mode: "onChange",

        });

    /* -------------------------------------------------------------------------- */
    /* Load Cart                                                                   */
    /* -------------------------------------------------------------------------- */

    useEffect(() => {

        const fetchCart = async () => {

            try {

                const data =
                    await getCart();

                setItems(data);

            } catch (error) {

                console.error(error);

                toast.error(
                    "Failed to load."
                );

            } finally {

                setPageLoading(false);

            }

        };

        fetchCart();

    }, []);

    /* -------------------------------------------------------------------------- */
    /* Summary                                                                     */
    /* -------------------------------------------------------------------------- */

    const summary =
        useMemo(
            () =>
                calculateCheckoutSummary(
                    items,
                ),
            [items],
        );

    /* -------------------------------------------------------------------------- */
    /* Place Order                                                                 */
    /* -------------------------------------------------------------------------- */

    const handlePlaceOrder =
        methods.handleSubmit(
            async (values) => {

                try {

                    setLoading(true);

                    await placeOrder({

                        items,

                        deliveryAddress:
                            values.deliveryAddress,

                        paymentMethod:
                            values.paymentMethod,

                        summary,

                    });

                    toast.success(
                        "Order placed successfully."
                    );

                } catch (error) {

                    console.error(error);

                    toast.error(
                        "Failed to place order."
                    );

                } finally {

                    setLoading(false);

                }

            },
        );

    /* -------------------------------------------------------------------------- */

    if (pageLoading) {

        return (

            <div
                className="
                    flex
                    min-h-screen
                    items-center
                    justify-center
                "
            >

                <div
                    className="
                        h-12
                        w-12
                        animate-spin
                        rounded-full
                        border-4
                        border-amber-500
                        border-t-transparent
                    "
                />

            </div>

        );

    }

    /* -------------------------------------------------------------------------- */

    return (

        <FormProvider {...methods}>

            <div
                className="
                    min-h-screen
                    bg-[#0B0F17]
                    px-6
                    py-10
                "
            >

                <div
                    className="
                        mx-auto
                        max-w-7xl
                    "
                >

                    {/* Header */}

                    <CheckoutHeader />

                    {/* Layout */}

                    <div
                        className="
                            mt-10
                            grid
                            gap-8
                            lg:grid-cols-3
                        "
                    >

                        {/* Left */}

                        <div
                            className="
                                space-y-8
                                lg:col-span-2
                            "
                        >

                            <DeliveryForm />

                            <PaymentMethod />

                        </div>

                        {/* Right */}

                        <OrderSummary
                            items={items}
                            summary={summary}
                            loading={loading}
                            onPlaceOrder={
                                handlePlaceOrder
                            }
                        />

                    </div>

                </div>

            </div>

        </FormProvider>

    );

};

export default Checkout;