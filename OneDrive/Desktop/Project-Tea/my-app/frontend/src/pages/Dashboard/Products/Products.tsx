import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import SectionTitle from "../../../components/dashboard/SectionTitle";
import DashboardCard from "../../../components/dashboard/DashboardCard";

import ProductTable from "./ProductTable";
import ProductFormModal from "./ProductFormModal";
import ProductDetailsDrawer from "./ProductDetailsDrawer";
import DeleteProductDialog from "./DeleteProductDialog";

import type{
    Product,
    ProductFormData,
} from "./products.types";

import {
    PRODUCTS,
    getProductStatus,
} from "./products.utils";

const Products = () => {

    const [products, setProducts] =
        useState<Product[]>(PRODUCTS);

    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);

    const [modalOpen, setModalOpen] =
        useState(false);

    const [drawerOpen, setDrawerOpen] =
        useState(false);

    const [deleteOpen, setDeleteOpen] =
        useState(false);

    const [mode, setMode] =
        useState<"add" | "edit">("add");

    const displayedProducts =
        useMemo(() => products, [products]);

    /* -------------------------------------------------------------------------- */
    /*                                    View                                    */
    /* -------------------------------------------------------------------------- */

    const handleView = (
        product: Product
    ) => {

        setSelectedProduct(product);

        setDrawerOpen(true);

    };

    /* -------------------------------------------------------------------------- */
    /*                                    Add                                     */
    /* -------------------------------------------------------------------------- */

    const handleAdd = () => {

        setMode("add");

        setSelectedProduct(null);

        setModalOpen(true);

    };

    /* -------------------------------------------------------------------------- */
    /*                                    Edit                                    */
    /* -------------------------------------------------------------------------- */

    const handleEdit = (
        product: Product
    ) => {

        setMode("edit");

        setSelectedProduct(product);

        setModalOpen(true);

    };

    /* -------------------------------------------------------------------------- */
    /*                                   Delete                                   */
    /* -------------------------------------------------------------------------- */

    const handleDelete = (
        product: Product
    ) => {

        setSelectedProduct(product);

        setDeleteOpen(true);

    };

    /* -------------------------------------------------------------------------- */
    /*                                 Save Product                               */
    /* -------------------------------------------------------------------------- */

    const handleSubmit = (
        data: ProductFormData
    ) => {

        if (mode === "add") {

            const newProduct: Product = {

                id: Date.now(),

                ...data,

                status: getProductStatus(
                    data.stock
                ),

                createdAt:
                    new Date().toLocaleDateString(),

                updatedAt:
                    new Date().toLocaleDateString(),

            };

            setProducts((prev) => [
                newProduct,
                ...prev,
            ]);

        } else if (selectedProduct) {

            setProducts((prev) =>
                prev.map((product) =>
                    product.id === selectedProduct.id
                        ? {
                              ...product,
                              ...data,
                              status:
                                  getProductStatus(
                                      data.stock
                                  ),
                              updatedAt:
                                  new Date().toLocaleDateString(),
                          }
                        : product
                )
            );

        }

        setModalOpen(false);

    };

    /* -------------------------------------------------------------------------- */
    /*                              Confirm Delete                                */
    /* -------------------------------------------------------------------------- */

    const confirmDelete = (
        product: Product
    ) => {

        setProducts((prev) =>
            prev.filter(
                (item) =>
                    item.id !== product.id
            )
        );

        setDeleteOpen(false);

    };

    return (

        <div className="space-y-8">

            <SectionTitle
                title="Products"
                subtitle="Manage all products"
                action={

                    <button
                        onClick={handleAdd}
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-lg
                            bg-amber-500
                            px-5
                            py-3
                            font-medium
                            text-black
                            transition
                            hover:bg-amber-400
                        "
                    >

                        <Plus size={18} />

                        Add Product

                    </button>

                }
            />

            <DashboardCard title="Products">

                <ProductTable
                    products={displayedProducts}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </DashboardCard>

            <ProductFormModal
                open={modalOpen}
                mode={mode}
                product={selectedProduct}
                onClose={() =>
                    setModalOpen(false)
                }
                onSubmit={handleSubmit}
            />

            <ProductDetailsDrawer
                open={drawerOpen}
                product={selectedProduct}
                onClose={() =>
                    setDrawerOpen(false)
                }
            />

            <DeleteProductDialog
                open={deleteOpen}
                product={selectedProduct}
                onClose={() =>
                    setDeleteOpen(false)
                }
                onDelete={confirmDelete}
            />

        </div>

    );

};

export default Products;