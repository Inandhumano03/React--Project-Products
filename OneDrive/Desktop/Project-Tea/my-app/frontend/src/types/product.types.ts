export interface ProductReview {
    id: number;
    userName: string;
    rating: number;
    comment: string;
}

export interface Product {
    id: number;
    productName: string;
    description: string;
    price: number;
    discount?: number;

    image: string | null;

    category: string;

    rating?: number;

    stock?: number;

    gallery?: string[];

    ingredients?: string[];

    nutrition?: string;

    reviews?: ProductReview[];

    isAvailable?: boolean;
}