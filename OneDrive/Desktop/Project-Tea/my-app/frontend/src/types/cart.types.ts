export interface CartProduct {
    id: number;
    productName: string;
    description: string;
    category: string;
    price: number;
    discount: number;
    image?: string;
}

export interface CartUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}

export interface CartItem {
    id: number;
    userId: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    status: "ACTIVE" | "ORDERED" | "REMOVED";

    createdBy: number;
    updatedBy?: number;

    createdAt: string;
    updatedAt: string;

    product: CartProduct;
    user: CartUser;
}

export interface CartResponse {
    carts: CartItem[];
}

export interface AddToCartPayload {
    productId: number;
    quantity: number;
}

export interface UpdateCartPayload {
    quantity: number;
}
export interface AddToCartProduct {
    id: number;
    productName: string;
}