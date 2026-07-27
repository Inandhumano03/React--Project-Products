import { Controller, useFormContext } from "react-hook-form";
import {
    Banknote,
    CreditCard,
    CheckCircle2,
} from "lucide-react";

import type {
    CheckoutFormValues,
    PaymentMethod as PaymentMethodType,
} from "../checkout.types";

const PAYMENT_OPTIONS: {
    value: PaymentMethodType;
    title: string;
    description: string;
    icon: React.ReactNode;
}[] = [
    {
        value: "COD",
        title: "Cash on Delivery",
        description: "Pay when your order is delivered.",
        icon: <Banknote size={26} />,
    },
    {
        value: "ONLINE",
        title: "Online Payment",
        description: "Pay securely using UPI, Cards or Net Banking.",
        icon: <CreditCard size={26} />,
    },
];

const PaymentMethod = () => {

    const {
        control,
    } = useFormContext<CheckoutFormValues>();

    return (

        <section
            className="
                rounded-3xl
                border
                border-white/10
                bg-[#111827]
                p-8
            "
        >

            {/* -------------------------------------------------------------- */}
            {/* Heading                                                       */}
            {/* -------------------------------------------------------------- */}

            <div className="mb-8">

                <h2 className="text-2xl font-bold text-white">
                    Payment Method
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                    Choose how you'd like to pay for your order.
                </p>

            </div>

            {/* -------------------------------------------------------------- */}

            <Controller
                control={control}
                name="paymentMethod"
                render={({ field }) => (

                    <div className="space-y-5">

                        {PAYMENT_OPTIONS.map((option) => {

                            const selected =
                                field.value === option.value;

                            return (

                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() =>
                                        field.onChange(option.value)
                                    }
                                    className={`
                                        relative
                                        flex
                                        w-full
                                        items-center
                                        gap-5
                                        rounded-2xl
                                        border
                                        p-5
                                        text-left
                                        transition-all
                                        duration-300

                                        ${
                                            selected
                                                ? `
                                                    border-amber-500
                                                    bg-amber-500/10
                                                  `
                                                : `
                                                    border-white/10
                                                    bg-[#1F2937]
                                                    hover:border-amber-500/40
                                                  `
                                        }
                                    `}
                                >

                                    {/* Icon */}

                                    <div
                                        className={`
                                            rounded-2xl
                                            p-4

                                            ${
                                                selected
                                                    ? "bg-amber-500 text-black"
                                                    : "bg-white/5 text-zinc-400"
                                            }
                                        `}
                                    >

                                        {option.icon}

                                    </div>

                                    {/* Content */}

                                    <div className="flex-1">

                                        <h3
                                            className="
                                                text-lg
                                                font-semibold
                                                text-white
                                            "
                                        >

                                            {option.title}

                                        </h3>

                                        <p className="mt-1 text-sm text-zinc-400">

                                            {option.description}

                                        </p>

                                    </div>

                                    {/* Selected */}

                                    {selected && (

                                        <CheckCircle2
                                            size={26}
                                            className="text-green-400"
                                        />

                                    )}

                                </button>

                            );

                        })}

                    </div>

                )}
            />

        </section>

    );

};

export default PaymentMethod;