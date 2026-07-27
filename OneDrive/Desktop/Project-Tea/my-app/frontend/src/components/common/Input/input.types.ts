import type {
    InputHTMLAttributes,
    ReactNode,
} from "react";

export interface InputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;

    // Theme variant
    variant?: "light" | "dark";
}