import type { ProductTableProps } from "../product.types";

import ProductRow from "./ProductRow";
import ProductTableLoading from "./ProductTableLoading";
import ProductTableError from "./ProductTableError";
import ProductTableEmpty from "./ProductTableEmpty";

const ProductTable = ({
    products,
    isLoading = false,
    error = null,
    onRetry,
    onAddProduct,
    onView,
    onEdit,
    onDelete,
}: ProductTableProps) => {

    if (isLoading) {
        return <ProductTableLoading />;
    }

    if (error) {
        return (
            <ProductTableError
                message={error}
                onRetry={onRetry}
            />
        );
    }

    if (products.length === 0) {
        return (
            <ProductTableEmpty
                onAddProduct={onAddProduct}
            />
        );
    }

    return (
        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-[#111827]
            "
        >
            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="border-b border-white/10 bg-white/5">

                        <tr>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Image
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Product
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Category
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Price
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Discount
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Created By
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Created At
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {products.map((product) => (

                            <ProductRow
                                key={product.id}
                                product={product}
                                onView={onView}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />

                        ))}

                    </tbody>

                </table>

            </div>
        </div>
    );
};

export default ProductTable;