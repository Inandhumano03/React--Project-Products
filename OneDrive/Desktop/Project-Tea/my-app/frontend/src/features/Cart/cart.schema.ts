import * as z from "zod";

export const cartSchema = z.object({

    quantity: z
        .number()
        .min(1)
        .max(99)

});

export type CartFormValues =
    z.infer<typeof cartSchema>;