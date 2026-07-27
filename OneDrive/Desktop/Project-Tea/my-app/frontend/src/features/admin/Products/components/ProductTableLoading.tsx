const ROWS = 6;

const ProductTableLoading = () => {
    return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">

            <table className="min-w-full">

                {/* Header */}

                <thead className="border-b border-white/10 bg-white/5">

                    <tr>

                        {[
                            "Image",
                            "Product",
                            "Category",
                            "Price",
                            "Discount",
                            "Created By",
                            "Created At",
                            "Actions",
                        ].map((header) => (
                            <th
                                key={header}
                                className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400"
                            >
                                {header}
                            </th>
                        ))}

                    </tr>

                </thead>

                <tbody>

                    {Array.from({ length: ROWS }).map((_, index) => (

                        <tr
                            key={index}
                            className="animate-pulse border-t border-white/5"
                        >

                            {/* Image */}

                            <td className="px-6 py-4">
                                <div className="h-14 w-14 rounded-xl bg-white/10" />
                            </td>

                            {/* Product */}

                            <td className="px-6 py-4">

                                <div className="mb-2 h-4 w-40 rounded bg-white/10" />

                                <div className="h-3 w-64 rounded bg-white/5" />

                            </td>

                            {/* Category */}

                            <td className="px-6 py-4">
                                <div className="h-7 w-24 rounded-full bg-white/10" />
                            </td>

                            {/* Price */}

                            <td className="px-6 py-4">
                                <div className="h-4 w-16 rounded bg-white/10" />
                            </td>

                            {/* Discount */}

                            <td className="px-6 py-4">
                                <div className="h-4 w-12 rounded bg-white/10" />
                            </td>

                            {/* Created By */}

                            <td className="px-6 py-4">
                                <div className="h-4 w-10 rounded bg-white/10" />
                            </td>

                            {/* Created At */}

                            <td className="px-6 py-4">
                                <div className="h-4 w-24 rounded bg-white/10" />
                            </td>

                            {/* Actions */}

                            <td className="px-6 py-4">

                                <div className="flex gap-2">

                                    <div className="h-9 w-9 rounded-lg bg-white/10" />

                                    <div className="h-9 w-9 rounded-lg bg-white/10" />

                                    <div className="h-9 w-9 rounded-lg bg-white/10" />

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default ProductTableLoading;