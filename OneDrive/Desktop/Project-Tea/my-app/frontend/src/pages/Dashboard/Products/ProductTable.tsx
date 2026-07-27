import ProductRow from "./ProductRow";

import type{
    ProductTableProps,
} from "./products.types";

const ProductTable = ({
    products,
    loading = false,
    onView,
    onEdit,
    onDelete,
}: ProductTableProps) => {

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-400">
                Loading products...
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="py-20 text-center">
                <h3 className="text-xl font-semibold text-white">
                    No Products Found
                </h3>

                <p className="mt-2 text-gray-400">
                    Try changing your filters or add a new product.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-2xl border border-[#2B2622]">

            <table className="min-w-full">

                <thead className="bg-[#1B1715]">

                    <tr>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Product
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Category
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Price
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Stock
                        </th>

                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                            Status
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-gray-400">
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
    );
};

export default ProductTable;