import { useEffect, useState } from "react";

import {
    Controller,
    useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import ProductImageUpload from "./ProductImageUpload";

import {
    uploadImage,
} from "../../../../services/appwrite/image.service";

import {
    productSchema,
    DEFAULT_PRODUCT_VALUES,
} from "../product.schema";

import type {
    ProductFormValues,
} from "../product.schema";

import {
    PRODUCT_CATEGORIES,
} from "../product.utils";

/* -------------------------------------------------------------------------- */
/*                                  Props                                     */
/* -------------------------------------------------------------------------- */

export interface ProductSubmitPayload {

    productName: string;

    description: string;

    category: string;

    price: number;

    discount: number;

    image?: string;

}

interface ProductFormProps {

    defaultValues?: ProductFormValues;

    previewUrl?: string;

    loading?: boolean;

    onSubmit: (
        values: ProductSubmitPayload,
    ) => void | Promise<void>;

}

/* -------------------------------------------------------------------------- */
/*                              Input Styles                                  */
/* -------------------------------------------------------------------------- */

const inputClass = `
w-full
rounded-xl
border
border-white/10
bg-neutral-900
px-4
py-3
text-white
placeholder:text-neutral-500
outline-none
transition-all
focus:border-amber-500
`;

const errorClass = `
mt-1
text-sm
text-red-400
`;

/* -------------------------------------------------------------------------- */
/*                              Component                                     */
/* -------------------------------------------------------------------------- */

const ProductForm = ({

    defaultValues = DEFAULT_PRODUCT_VALUES,

    previewUrl,

    loading = false,

    onSubmit,

}: ProductFormProps) => {

    const {

        register,

        control,

        handleSubmit,

        reset,

        formState: {

            errors,

            isSubmitting,

        },

    } = useForm<ProductFormValues>({

        resolver: zodResolver(productSchema) as any,

        defaultValues,

    });

    const [

        selectedImage,

        setSelectedImage,

    ] = useState<File | undefined>();

    /* ---------------------------------------------------------------------- */
    /* Reset Form                                                             */
    /* ---------------------------------------------------------------------- */

    useEffect(() => {

        reset(defaultValues);

    }, [

        defaultValues,

        reset,

    ]);

    /* ---------------------------------------------------------------------- */
    /* Submit Product                                                         */
    /* ---------------------------------------------------------------------- */

    const handleFormSubmit = async (

        values: ProductFormValues,

    ) => {

        let image: string | undefined =
            typeof values.image === "string"
                ? values.image
                : previewUrl;

        if (values.image instanceof File) {

            const uploaded =
                await uploadImage(values.image);

            image = uploaded.$id;

        }

        await onSubmit({

            productName: values.productName,

            description: values.description,

            category: values.category,

            price: values.price,

            discount: values.discount,

            image,

        });

    };
    return (

        <form
            onSubmit={handleSubmit(handleFormSubmit as any)}
            className="space-y-8"
        >

            {/* ------------------------------------------------------------------ */}
            {/*                           Product Image                            */}
            {/* ------------------------------------------------------------------ */}

            <div>

                <label
                    className="
                        mb-2
                        block
                        text-sm
                        font-medium
                        text-neutral-300
                    "
                >
                    Product Image
                </label>

                <Controller
                    control={control}
                    name="image"
                    render={({ field }) => (

                        <ProductImageUpload
                            value={selectedImage}
                            previewUrl={previewUrl}
                            error={errors.image?.message}
                            onChange={(file) => {

                                setSelectedImage(file);

                                field.onChange(file);

                            }}
                        />

                    )}
                />

            </div>

            {/* ------------------------------------------------------------------ */}
            {/*                           Product Name                             */}
            {/* ------------------------------------------------------------------ */}

            <div>

                <label
                    className="
                        mb-2
                        block
                        text-sm
                        font-medium
                        text-neutral-300
                    "
                >
                    Product Name
                </label>

                <input
                    type="text"
                    placeholder="Enter product name"
                    {...register("productName")}
                    className={inputClass}
                />

                {errors.productName && (

                    <p className={errorClass}>
                        {errors.productName.message}
                    </p>

                )}

            </div>

            {/* ------------------------------------------------------------------ */}
            {/*                           Description                              */}
            {/* ------------------------------------------------------------------ */}

            <div>

                <label
                    className="
                        mb-2
                        block
                        text-sm
                        font-medium
                        text-neutral-300
                    "
                >
                    Description
                </label>

                <textarea
                    rows={5}
                    placeholder="Enter product description"
                    {...register("description")}
                    className={`
                        ${inputClass}
                        resize-none
                    `}
                />

                {errors.description && (

                    <p className={errorClass}>
                        {errors.description.message}
                    </p>

                )}

            </div>
                        {/* ------------------------------------------------------------------ */}
            {/*                              Category                              */}
            {/* ------------------------------------------------------------------ */}

            <div>

                <label
                    className="
                        mb-2
                        block
                        text-sm
                        font-medium
                        text-neutral-300
                    "
                >
                    Category
                </label>

                <select
                    {...register("category")}
                    className={inputClass}
                >

                    <option value="">
                        Select Category
                    </option>

                    {PRODUCT_CATEGORIES.map((category) => (

                        <option
                            key={category}
                            value={category}
                        >
                            {category}
                        </option>

                    ))}

                </select>

                {errors.category && (

                    <p className={errorClass}>
                        {errors.category.message}
                    </p>

                )}

            </div>

            {/* ------------------------------------------------------------------ */}
            {/*                       Price & Discount                             */}
            {/* ------------------------------------------------------------------ */}

            <div
                className="
                    grid
                    gap-6
                    md:grid-cols-2
                "
            >

                {/* -------------------------------------------------------------- */}
                {/* Price                                                         */}
                {/* -------------------------------------------------------------- */}

                <div>

                    <label
                        className="
                            mb-2
                            block
                            text-sm
                            font-medium
                            text-neutral-300
                        "
                    >
                        Price
                    </label>

                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        {...register("price", {
                            valueAsNumber: true,
                        })}
                        className={inputClass}
                    />

                    {errors.price && (

                        <p className={errorClass}>
                            {errors.price.message}
                        </p>

                    )}

                </div>

                {/* -------------------------------------------------------------- */}
                {/* Discount                                                      */}
                {/* -------------------------------------------------------------- */}

                <div>

                    <label
                        className="
                            mb-2
                            block
                            text-sm
                            font-medium
                            text-neutral-300
                        "
                    >
                        Discount (%)
                    </label>

                    <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0"
                        {...register("discount", {
                            valueAsNumber: true,
                        })}
                        className={inputClass}
                    />

                    {errors.discount && (

                        <p className={errorClass}>
                            {errors.discount.message}
                        </p>

                    )}

                </div>

            </div>
                        {/* ------------------------------------------------------------------ */}
            {/*                              Actions                               */}
            {/* ------------------------------------------------------------------ */}

            <div
                className="
                    flex
                    flex-col-reverse
                    gap-4
                    pt-6
                    sm:flex-row
                    sm:justify-end
                "
            >

                {/* -------------------------------------------------------------- */}
                {/* Reset                                                         */}
                {/* -------------------------------------------------------------- */}

                <button
                    type="button"
                    onClick={() => {

                        reset(defaultValues);

                        setSelectedImage(undefined);

                    }}
                    disabled={loading || isSubmitting}
                    className="
                        rounded-xl
                        border
                        border-neutral-700
                        px-6
                        py-3
                        text-white
                        transition-all
                        hover:border-neutral-500
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >
                    Reset
                </button>

                {/* -------------------------------------------------------------- */}
                {/* Save                                                          */}
                {/* -------------------------------------------------------------- */}

                <button
                    type="submit"
                    disabled={loading || isSubmitting}
                    className="
                        rounded-xl
                        bg-amber-500
                        px-6
                        py-3
                        font-medium
                        text-black
                        transition-all
                        hover:bg-amber-400
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >
                    {loading || isSubmitting
                        ? "Saving..."
                        : "Save Product"}
                </button>

            </div>

        </form>

    );

};

export default ProductForm;