import { useEffect, useState } from "react";
import { X } from "lucide-react";

import type{
    ProductFormData,
    ProductFormModalProps,
} from "./products.types";

import {
    DEFAULT_PRODUCT,
    PRODUCT_CATEGORIES,
} from "./products.utils";

const ProductFormModal = ({
    open,
    mode,
    product,
    onClose,
    onSubmit,
}: ProductFormModalProps) => {

    const [formData, setFormData] =
        useState<ProductFormData>(DEFAULT_PRODUCT);

    useEffect(() => {

        if (mode === "edit" && product) {

            setFormData({
                productName: product.productName,
                description: product.description,
                category: product.category,
                price: product.price,
                stock: product.stock,
                image: product.image,
            });

        } else {

            setFormData(DEFAULT_PRODUCT);

        }

    }, [mode, product]);

    if (!open) return null;

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "price" || name === "stock"
                    ? Number(value)
                    : value,
        }));

    };

    const handleSubmit = (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        onSubmit(formData);

    };

    return (

        <div
            className="
                fixed inset-0 z-50
                flex items-center justify-center
                bg-black/60
                p-4
            "
        >

            <div
                className="
                    w-full
                    max-w-2xl
                    rounded-2xl
                    bg-[#171412]
                    border
                    border-[#2B2622]
                "
            >

                {/* Header */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-[#2B2622]
                        p-6
                    "
                >

                    <h2 className="text-xl font-semibold text-white">

                        {mode === "add"
                            ? "Add Product"
                            : "Edit Product"}

                    </h2>

                    <button onClick={onClose}>
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 p-6"
                >

                    <input
                        name="productName"
                        placeholder="Product Name"
                        value={formData.productName}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-[#2B2622] bg-[#1B1715] p-3 text-white"
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        className="w-full rounded-lg border border-[#2B2622] bg-[#1B1715] p-3 text-white"
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-[#2B2622] bg-[#1B1715] p-3 text-white"
                    >

                        {PRODUCT_CATEGORIES.map((category) => (

                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>

                        ))}

                    </select>

                    <div className="grid grid-cols-2 gap-4">

                        <input
                            type="number"
                            name="price"
                            placeholder="Price"
                            value={formData.price}
                            onChange={handleChange}
                            className="rounded-lg border border-[#2B2622] bg-[#1B1715] p-3 text-white"
                            required
                        />

                        <input
                            type="number"
                            name="stock"
                            placeholder="Stock"
                            value={formData.stock}
                            onChange={handleChange}
                            className="rounded-lg border border-[#2B2622] bg-[#1B1715] p-3 text-white"
                            required
                        />

                    </div>

                    <input
                        name="image"
                        placeholder="Image URL"
                        value={formData.image}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-[#2B2622] bg-[#1B1715] p-3 text-white"
                    />

                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                rounded-lg
                                border
                                border-[#2B2622]
                                px-5
                                py-2
                                text-white
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="
                                rounded-lg
                                bg-amber-500
                                px-5
                                py-2
                                font-medium
                                text-black
                                hover:bg-amber-400
                            "
                        >
                            {mode === "add"
                                ? "Add Product"
                                : "Save Changes"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default ProductFormModal;