import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import ProductHeader from "../components/ProductHeader";
import ProductToolbar from "../components/ProductToolbar";
import ProductSearch from "../components/ProductSearch";
import ProductFilters from "../components/ProductFilters";
import ProductTable from "../components/ProductTable";
import ProductPagination from "../components/ProductPagination";
import ProductModal from "../components/ProductModal";
import { createProduct, getProducts, updateProduct, deleteProduct, } from "../../../../services/product.service";
import ProductForm from "../components/ProductForm";
import { toast } from "sonner";

import {
    DEFAULT_PRODUCT_VALUES,
} from "../product.schema";

import type {
    ProductSubmitPayload,
} from "../components/ProductForm";
import type {
    Product,
    ProductFilters as ProductFiltersType,
    ProductModalMode,
} from "../product.types";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import {
    DEFAULT_PRODUCT_FILTERS,
    filterProducts,
} from "../product.utils";

const ProductList = () => {

    /* -------------------------------------------------------------------------- */
    /*                                   State                                    */
    /* -------------------------------------------------------------------------- */

    const [products, setProducts] =
        useState<Product[]>([]);

    const [filters, setFilters] =
        useState<ProductFiltersType>(
            DEFAULT_PRODUCT_FILTERS
        );

   /* -------------------------------------------------------------------------- */
/*                              Loading States                                */
/* -------------------------------------------------------------------------- */

const [
    tableLoading,
    setTableLoading,
] = useState(false);

const [
    formLoading,
    setFormLoading,
] = useState(false);

/*
deleteLoading already exists.
*/
    const [error, setError] =
        useState<string | null>(null);

    const [currentPage, setCurrentPage] =
        useState(1);

    const [pageSize, setPageSize] =
        useState(10);

    const [debouncedSearch, setDebouncedSearch] =
        useState("");

    const [isModalOpen, setIsModalOpen] =
        useState(false);

    const [modalMode, setModalMode] =
        useState<ProductModalMode>("create");

    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);

    /* -------------------------------------------------------------------------- */
    /*                              Delete State                                  */
    /* -------------------------------------------------------------------------- */

    const [
        isDeleteModalOpen,
        setIsDeleteModalOpen,
    ] = useState(false);

    const [
        deleteLoading,
        setDeleteLoading,
    ] = useState(false);

    const [
        selectedProductToDelete,
        setSelectedProductToDelete,
    ] = useState<Product | null>(null);
    /* -------------------------------------------------------------------------- */

    const fetchProducts = async () => {
        try {
            setTableLoading(true);
            setError(null);

            const data = await getProducts();

            setProducts(data);
        } catch (err) {
            console.error(err);

            setError(
                "Failed to load products."
            );
        } finally {
            setTableLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    /* -------------------------------------------------------------------------- */

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(filters.search);
        }, 300);

        return () => clearTimeout(timer);
    }, [filters.search]);

    /* -------------------------------------------------------------------------- */

    const filteredProducts = useMemo(() => {

        return filterProducts(products, {
            ...filters,
            search: debouncedSearch,
        });

    }, [
        products,
        filters,
        debouncedSearch,
    ]);

    const formDefaultValues = useMemo(() => {

        if (!selectedProduct) {
            return DEFAULT_PRODUCT_VALUES;
        }

        return {
            productName: selectedProduct.productName,
            description: selectedProduct.description,
            category: selectedProduct.category,
            price: selectedProduct.price,
            discount: selectedProduct.discount ?? 0,
            image: selectedProduct.image ?? "",
        };

    }, [selectedProduct]);

    /* -------------------------------------------------------------------------- */

    const paginatedProducts = useMemo(() => {

        const start =
            (currentPage - 1) * pageSize;

        return filteredProducts.slice(
            start,
            start + pageSize
        );

    }, [
        filteredProducts,
        currentPage,
        pageSize,
    ]);

    const totalPages = Math.max(
        1,
        Math.ceil(
            filteredProducts.length /
            pageSize
        )
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [
        debouncedSearch,
        filters.category,
        filters.sortBy,
    ]);

    /* -------------------------------------------------------------------------- */
    const handleAddProduct = () => {

        setModalMode("create");

        setSelectedProduct(null);

        setIsModalOpen(true);

    };

    const handleEditProduct = (
        product: Product
    ) => {

        setModalMode("edit");

        setSelectedProduct(product);

        setIsModalOpen(true);

    };

    const handleCloseModal = () => {

        setIsModalOpen(false);

        setSelectedProduct(null);

        setModalMode("create");

    };

    /* -------------------------------------------------------------------------- */
    /*                            Delete Handlers                                 */
    /* -------------------------------------------------------------------------- */

    const handleDeleteClick = (
        product: Product
    ) => {

        setSelectedProductToDelete(product);

        setIsDeleteModalOpen(true);

    };

    const handleCloseDeleteModal = () => {

        if (deleteLoading) return;

        setIsDeleteModalOpen(false);

        setSelectedProductToDelete(null);

    };

    const handleDeleteConfirm = async () => {

        if (!selectedProductToDelete) {
            return;
        }

        try {

            setDeleteLoading(true);

            await deleteProduct(
                selectedProductToDelete.id
            );

            toast.success(
                "Product deleted successfully."
            );

            await fetchProducts();

            handleCloseDeleteModal();

        } catch (error) {

            console.error(error);

            toast.error(
                "Failed to delete product."
            );

        } finally {

            setDeleteLoading(false);

        }

    };

    const handleSubmitProduct = async (
        values: ProductSubmitPayload
    ) => {

        try {

            setFormLoading(true);
            setError(null);

            if (modalMode === "create") {

                await createProduct({
                    productName: values.productName,
                    description: values.description,
                    category: values.category,
                    price: values.price,
                    discount: values.discount,
                    image: values.image,
                });

                toast.success("Product created successfully.");

            } else if (selectedProduct) {

                await updateProduct(
                    selectedProduct.id,
                    {
                        productName: values.productName,
                        description: values.description,
                        category: values.category,
                        price: values.price,
                        discount: values.discount,
                        image: values.image,
                    }
                );

                toast.success("Product updated successfully.");
            }

            await fetchProducts();

            handleCloseModal();

        } catch (err) {

            console.error(err);

            const message =
                modalMode === "create"
                    ? "Failed to create product."
                    : "Failed to update product.";

            setError(message);

            toast.error(message);

        } finally {

            setFormLoading(false);

        }

    };
    /* -------------------------------------------------------------------------- */

    return (
        <motion.section
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.4,
            }}
            className="space-y-6"
        >

            <ProductHeader
                totalProducts={filteredProducts.length}
                onAddProduct={handleAddProduct}
            />

            <ProductToolbar>

                <ProductSearch
                    value={filters.search}
                    onChange={(value) =>
                        setFilters({
                            ...filters,
                            search: value,
                        })
                    }
                />

                <ProductFilters
                    filters={filters}
                    onChange={setFilters}
                />

            </ProductToolbar>

            <ProductTable
                products={paginatedProducts}
                isLoading={tableLoading}
                error={error}
                onRetry={fetchProducts}
                onAddProduct={handleAddProduct}
                onEdit={handleEditProduct}
                onDelete={handleDeleteClick}
            />
            <ProductPagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={(size) => {
                    setPageSize(size);
                    setCurrentPage(1);
                }}
            />

            <ProductModal
                open={isModalOpen}
                title={
                    modalMode === "create"
                        ? "Add Product"
                        : "Edit Product"
                }
                onClose={handleCloseModal}
            >
                <ProductForm
                    defaultValues={formDefaultValues}
                    previewUrl={selectedProduct?.image ?? ""}
                    loading={formLoading}
                    onSubmit={handleSubmitProduct}
                />
            </ProductModal>

            <DeleteConfirmationModal
                open={isDeleteModalOpen}
                loading={deleteLoading}
                productName={
                    selectedProductToDelete?.productName
                }
                onClose={handleCloseDeleteModal}
                onConfirm={handleDeleteConfirm}
            />

        </motion.section>
    );
};

export default ProductList;