import api from "./api";
import type { Product } from "../types/product.types";
/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

// export interface Product {
//     id: number;
//     productName: string;
//     description: string;
//     price: number;
//     discount?: number;
//     category: string;
//     image?: string | null;
//     rating?: number;
//     createdBy?: number;
//     updatedBy?: number;
//     createdAt?: string;
//     updatedAt?: string;
// }

export interface GetProductsParams {
    search?: string;
    category?: string;
    page?: number;
    limit?: number;
}

export interface ProductsResponse {
    products: Product[];
}

export interface ProductResponse {
    product: Product;
}

export interface CreateProductPayload {
    productName: string;
    description: string;
    category: string;
    price: number;
    discount?: number;
    image?: string | null;
}

export interface UpdateProductPayload {

    productName: string;

    description: string;

    category: string;

    price: number;

    discount?: number;

    image?: string | null;

}
/* -------------------------------------------------------------------------- */
/*                                API Endpoint                                */
/* -------------------------------------------------------------------------- */

const PRODUCT_ENDPOINT = "/products";

/* -------------------------------------------------------------------------- */
/*                               Get Products                                 */
/* -------------------------------------------------------------------------- */

export const getProducts = async (
    params?: GetProductsParams
): Promise<Product[]> => {
    const response = await api.get<ProductsResponse>(
        PRODUCT_ENDPOINT,
        {
            params,
        }
    );

    return response.data.products;
};

/* -------------------------------------------------------------------------- */
/*                               Get Product                                  */
/* -------------------------------------------------------------------------- */

export const getProductById = async (
    id: number
): Promise<Product> => {
    const response = await api.get<ProductResponse>(
        `${PRODUCT_ENDPOINT}/${id}`
    );

    return response.data.product;
};

/* -------------------------------------------------------------------------- */
/*                              Create Product                                */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*                              Create Product                                */
/* -------------------------------------------------------------------------- */

export const createProduct = async (
    data: CreateProductPayload
): Promise<Product> => {

   const payload = {
    productName: data.productName,
    description: data.description,
    category: data.category,
    price: data.price,
    discount: data.discount ?? 0,
    image: data.image ?? null,
};

    const response = await api.post<Product>(
        PRODUCT_ENDPOINT,
        payload
    );

    return response.data;
};

/* -------------------------------------------------------------------------- */
/*                              Update Product                                */
/* -------------------------------------------------------------------------- */

export const updateProduct = async (
    id: number,
    data: UpdateProductPayload
): Promise<Product> => {
    const response = await api.put<Product>(
        `${PRODUCT_ENDPOINT}/${id}`,
        data
    );

    return response.data;
};

/* -------------------------------------------------------------------------- */
/*                              Delete Product                                */
/* -------------------------------------------------------------------------- */

export const deleteProduct = async (
    id: number
): Promise<void> => {
    await api.delete(`${PRODUCT_ENDPOINT}/${id}`);
};