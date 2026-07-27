import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*                           Delivery Address                                 */
/* -------------------------------------------------------------------------- */

export const deliveryAddressSchema = z.object({

    fullName: z
        .string()
        .trim()
        .min(3, "Full name must be at least 3 characters."),

    phoneNumber: z
        .string()
        .trim()
        .regex(
            /^[6-9]\d{9}$/,
            "Please enter a valid mobile number.",
        ),

    email: z
        .string()
        .trim()
        .email("Please enter a valid email address."),

    addressLine1: z
        .string()
        .trim()
        .min(5, "Address is required."),

    addressLine2: z
        .string()
        .trim()
        .optional(),

    city: z
        .string()
        .trim()
        .min(2, "City is required."),

    state: z
        .string()
        .trim()
        .min(2, "State is required."),

    pincode: z
        .string()
        .trim()
        .regex(
            /^[1-9][0-9]{5}$/,
            "Please enter a valid pincode.",
        ),

    landmark: z
        .string()
        .trim()
        .optional(),

    notes: z
        .string()
        .trim()
        .max(
            300,
            "Order notes cannot exceed 300 characters.",
        )
        .optional(),

});

/* -------------------------------------------------------------------------- */
/*                           Checkout Form                                    */
/* -------------------------------------------------------------------------- */

export const checkoutSchema = z.object({

    deliveryAddress:
        deliveryAddressSchema,

    paymentMethod: z.enum([
        "COD",
        "ONLINE",
    ]),

});

/* -------------------------------------------------------------------------- */
/*                               Types                                        */
/* -------------------------------------------------------------------------- */

export type CheckoutFormInput =
    z.input<typeof checkoutSchema>;

export type CheckoutFormValues =
    z.output<typeof checkoutSchema>;

/* -------------------------------------------------------------------------- */
/*                          Default Values                                    */
/* -------------------------------------------------------------------------- */

export const DEFAULT_CHECKOUT_VALUES: CheckoutFormInput = {

    deliveryAddress: {

        fullName: "",

        phoneNumber: "",

        email: "",

        addressLine1: "",

        addressLine2: "",

        city: "",

        state: "",

        pincode: "",

        landmark: "",

        notes: "",

    },

    paymentMethod: "COD",

};