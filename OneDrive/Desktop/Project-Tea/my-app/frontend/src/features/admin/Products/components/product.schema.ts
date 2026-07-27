import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*                            Product Validation                              */
/* -------------------------------------------------------------------------- */

export const productSchema = z.object({
    productName: z
        .string()
        .trim()
        .min(3, "Product name must be at least 3 characters.")
        .max(100, "Product name cannot exceed 100 characters."),

    description: z
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters.")
        .max(1000, "Description cannot exceed 1000 characters."),

    category: z
        .string()
        .trim()
        .min(1, "Please select a category."),

price: z.coerce
    .number()
    .refine((value) => !isNaN(value), {
        message: "Price is required",
    })
    .min(0, "Price cannot be negative."),
  
discount: z.coerce
    .number()
    .refine((value) => !isNaN(value), {
        message: "Discount is required",
    })
    .min(0, "Discount cannot be less than 0%.")
    .max(100, "Discount cannot exceed 100%.")
    .default(0),
});

/* -------------------------------------------------------------------------- */
/*                             Form Values Type                               */
/* -------------------------------------------------------------------------- */

export type ProductFormValues =
    z.infer<typeof productSchema>;

/* -------------------------------------------------------------------------- */
/*                           Default Form Values                              */
/* -------------------------------------------------------------------------- */

export const DEFAULT_PRODUCT_VALUES: ProductFormValues = {
    productName: "",
    description: "",
    category: "",
    price: 0,
    discount: 0,
};