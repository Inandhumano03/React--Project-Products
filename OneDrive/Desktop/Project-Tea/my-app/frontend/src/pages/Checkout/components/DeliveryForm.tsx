import { Controller, useFormContext } from "react-hook-form";
import {
    User,
    Phone,
    Mail,
    MapPin,
    Building2,
    Landmark,
    StickyNote,
} from "lucide-react";

import type {
    CheckoutFormValues,
} from "../checkout.types";

const DeliveryForm = () => {

    const {
        control,
        formState: {
            errors,
        },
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
                    Delivery Details
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                    Please enter the address where your
                    order should be delivered.
                </p>

            </div>

            {/* -------------------------------------------------------------- */}

            <div className="grid gap-6">

                {/* Full Name */}

                <Controller
                    name="deliveryAddress.fullName"
                    control={control}
                    render={({ field }) => (

                        <InputField
                            icon={<User size={18} />}
                            label="Full Name"
                            placeholder="Enter your full name"
                            error={
                                errors.deliveryAddress?.fullName?.message
                            }
                            {...field}
                        />

                    )}
                />

                {/* Phone */}

                <Controller
                    name="deliveryAddress.phoneNumber"
                    control={control}
                    render={({ field }) => (

                        <InputField
                            icon={<Phone size={18} />}
                            label="Phone Number"
                            placeholder="9876543210"
                            error={
                                errors.deliveryAddress?.phoneNumber?.message
                            }
                            {...field}
                        />

                    )}
                />

                {/* Email */}

                <Controller
                    name="deliveryAddress.email"
                    control={control}
                    render={({ field }) => (

                        <InputField
                            icon={<Mail size={18} />}
                            label="Email"
                            placeholder="name@example.com"
                            error={
                                errors.deliveryAddress?.email?.message
                            }
                            {...field}
                        />

                    )}
                />

                {/* Address */}

                <Controller
                    name="deliveryAddress.addressLine1"
                    control={control}
                    render={({ field }) => (

                        <InputField
                            icon={<MapPin size={18} />}
                            label="Address"
                            placeholder="House No, Street"
                            error={
                                errors.deliveryAddress?.addressLine1?.message
                            }
                            {...field}
                        />

                    )}
                />

                {/* Landmark */}

                <Controller
                    name="deliveryAddress.landmark"
                    control={control}
                    render={({ field }) => (

                        <InputField
                            icon={<Landmark size={18} />}
                            label="Landmark"
                            placeholder="Near..."
                            error={
                                errors.deliveryAddress?.landmark?.message
                            }
                            {...field}
                        />

                    )}
                />

                {/* City + State */}

                <div className="grid gap-6 md:grid-cols-2">

                    <Controller
                        name="deliveryAddress.city"
                        control={control}
                        render={({ field }) => (

                            <InputField
                                icon={<Building2 size={18} />}
                                label="City"
                                placeholder="City"
                                error={
                                    errors.deliveryAddress?.city?.message
                                }
                                {...field}
                            />

                        )}
                    />

                    <Controller
                        name="deliveryAddress.state"
                        control={control}
                        render={({ field }) => (

                            <InputField
                                icon={<Building2 size={18} />}
                                label="State"
                                placeholder="State"
                                error={
                                    errors.deliveryAddress?.state?.message
                                }
                                {...field}
                            />

                        )}
                    />

                </div>

                {/* Pincode */}

                <Controller
                    name="deliveryAddress.pincode"
                    control={control}
                    render={({ field }) => (

                        <InputField
                            icon={<MapPin size={18} />}
                            label="Pincode"
                            placeholder="636701"
                            error={
                                errors.deliveryAddress?.pincode?.message
                            }
                            {...field}
                        />

                    )}
                />

                {/* Notes */}

                <Controller
                    name="deliveryAddress.notes"
                    control={control}
                    render={({ field }) => (

                        <div>

                            <label className="mb-2 block text-sm font-medium text-white">
                                Order Notes
                            </label>

                            <div
                                className="
                                    flex
                                    rounded-xl
                                    border
                                    border-white/10
                                    bg-[#1F2937]
                                "
                            >

                                <div className="p-4 text-zinc-500">

                                    <StickyNote size={18} />

                                </div>

                                <textarea
                                    rows={4}
                                    placeholder="Special delivery instructions..."
                                    className="
                                        w-full
                                        resize-none
                                        bg-transparent
                                        p-4
                                        text-white
                                        outline-none
                                        placeholder:text-zinc-500
                                    "
                                    {...field}
                                />

                            </div>

                        </div>

                    )}
                />

            </div>

        </section>

    );

};

export default DeliveryForm;

/* -------------------------------------------------------------------------- */
/*                             Reusable Input                                 */
/* -------------------------------------------------------------------------- */

interface InputFieldProps
    extends React.InputHTMLAttributes<HTMLInputElement> {

    icon: React.ReactNode;

    label: string;

    error?: string;

}

const InputField = ({
    icon,
    label,
    error,
    ...props
}: InputFieldProps) => (

    <div>

        <label className="mb-2 block text-sm font-medium text-white">

            {label}

        </label>

        <div
            className="
                flex
                items-center
                rounded-xl
                border
                border-white/10
                bg-[#1F2937]
            "
        >

            <div className="px-4 text-zinc-500">

                {icon}

            </div>

            <input
                {...props}
                className="
                    w-full
                    bg-transparent
                    py-4
                    pr-4
                    text-white
                    outline-none
                    placeholder:text-zinc-500
                "
            />

        </div>

        {error && (

            <p className="mt-2 text-sm text-red-500">

                {error}

            </p>

        )}

    </div>

);