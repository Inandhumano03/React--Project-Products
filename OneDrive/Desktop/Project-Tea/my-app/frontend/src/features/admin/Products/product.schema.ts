import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*                            Product Validation                              */
/* -------------------------------------------------------------------------- */

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const ACCEPTED_IMAGE_TYPES = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
];

export const productSchema = z.object({

    /* ---------------------------------------------------------------------- */
    /* Product Name                                                           */
    /* ---------------------------------------------------------------------- */

    productName: z
        .string()
        .trim()
        .min(3, "Product name must be at least 3 characters.")
        .max(100, "Product name cannot exceed 100 characters."),

    /* ---------------------------------------------------------------------- */
    /* Description                                                            */
    /* ---------------------------------------------------------------------- */

    description: z
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters.")
        .max(1000, "Description cannot exceed 1000 characters."),

    /* ---------------------------------------------------------------------- */
    /* Category                                                               */
    /* ---------------------------------------------------------------------- */

    category: z
        .string()
        .trim()
        .min(1, "Please select a category."),

    /* ---------------------------------------------------------------------- */
    /* Price                                                                  */
    /* ---------------------------------------------------------------------- */

    price: z
    .number()
    .min(0, "Price cannot be negative."),
    /* ---------------------------------------------------------------------- */
    /* Discount                                                               */
    /* ---------------------------------------------------------------------- */

  discount: z
    .number()
    .min(0, "Discount cannot be less than 0%.")
    .max(100, "Discount cannot exceed 100%."),
    /* ---------------------------------------------------------------------- */
    /* Image                                                                  */
    /* ---------------------------------------------------------------------- */

    image: z
        .union([

            z
                .instanceof(File)
                .refine(
                    (file) =>
                        ACCEPTED_IMAGE_TYPES.includes(file.type),
                    {
                        message:
                            "Only JPG, JPEG, PNG and WEBP images are allowed.",
                    },
                )
                .refine(
                    (file) =>
                        file.size <= MAX_FILE_SIZE,
                    {
                        message:
                            "Image size must not exceed 5 MB.",
                    },
                ),

            z
                .string()
                .min(1)
                .trim(),

            z.undefined(),

        ])
        .optional(),

});

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */

export type ProductFormInput = z.infer<typeof productSchema>;

export type ProductFormValues = ProductFormInput;

/* -------------------------------------------------------------------------- */
/*                           Default Form Values                              */
/* -------------------------------------------------------------------------- */

export const DEFAULT_PRODUCT_VALUES: ProductFormValues = {

    productName: "",

    description: "",

    category: "",

    price: 0,

    discount: 0,

    image: undefined,

};