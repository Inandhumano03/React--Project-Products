import {
    CheckCircle2,
    Coffee,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import type{
    LoginContent,
    LoginDecoration,
    LoginFeature,
    LoginFormData,
} from "./login.types";

/* -------------------------------------------------------------------------- */
/*                              Login Content                                 */
/* -------------------------------------------------------------------------- */

export const LOGIN_CONTENT: LoginContent = {
    badge: "Welcome Back",
    title: "Sign in to your account",
    subtitle:
        "Access your dashboard, manage orders, products, and continue your Tea House journey.",
};

/* -------------------------------------------------------------------------- */
/*                              Login Features                                */
/* -------------------------------------------------------------------------- */

export const LOGIN_FEATURES: LoginFeature[] = [
    {
        id: 1,
        title: "Secure Authentication",
        description:
            "JWT-based authentication with protected routes.",
    },
    {
        id: 2,
        title: "Role Based Access",
        description:
            "Dedicated dashboards for User, Manager, and Admin.",
    },
    {
        id: 3,
        title: "Fast & Reliable",
        description:
            "Experience a modern and responsive management system.",
    },
];

/* -------------------------------------------------------------------------- */
/*                          Default Form Values                               */
/* -------------------------------------------------------------------------- */

export const LOGIN_DEFAULT_VALUES: LoginFormData = {
    email: "",
    password: "",
    rememberMe: false,
};

/* -------------------------------------------------------------------------- */
/*                         Floating Decorations                               */
/* -------------------------------------------------------------------------- */

export const LOGIN_DECORATIONS: LoginDecoration[] = [
    {
        id: 1,
        icon: <Coffee size={28} />,
        className:
            "top-16 left-12 text-amber-400/20",
    },
    {
        id: 2,
        icon: <Sparkles size={24} />,
        className:
            "top-32 right-16 text-orange-400/20",
    },
    {
        id: 3,
        icon: <ShieldCheck size={26} />,
        className:
            "bottom-24 left-16 text-green-400/20",
    },
    {
        id: 4,
        icon: <CheckCircle2 size={22} />,
        className:
            "bottom-12 right-20 text-blue-400/20",
    },
];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const getLoginContent = () =>
    LOGIN_CONTENT;

export const getLoginFeatures = () =>
    LOGIN_FEATURES;

export const getDefaultLoginValues = () =>
    LOGIN_DEFAULT_VALUES;

export const getLoginDecorationById = (
    id: number
) =>
    LOGIN_DECORATIONS.find(
        (item) => item.id === id
    );

/* -------------------------------------------------------------------------- */
/*                              Future API                                    */
/* -------------------------------------------------------------------------- */

export async function fetchLoginConfig() {
    // Future API Integration
    //
    // Example:
    // return axios.get("/auth/login/config");
    //
    // Response:
    // {
    //     content,
    //     features
    // }

    return Promise.resolve({
        content: LOGIN_CONTENT,
        features: LOGIN_FEATURES,
    });
}