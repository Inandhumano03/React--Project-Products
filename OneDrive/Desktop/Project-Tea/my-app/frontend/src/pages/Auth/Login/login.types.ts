import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                 Login Form                                 */
/* -------------------------------------------------------------------------- */

export interface LoginFormData {
    email: string;
    password: string;
    rememberMe: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              Login Content                                 */
/* -------------------------------------------------------------------------- */

export interface LoginContent {
    badge: string;
    title: string;
    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                              Feature Item                                  */
/* -------------------------------------------------------------------------- */

export interface LoginFeature {
    id: number;
    title: string;
    description: string;
}

/* -------------------------------------------------------------------------- */
/*                          Floating Decoration                               */
/* -------------------------------------------------------------------------- */

export interface LoginDecoration {
    id: number;
    icon: ReactNode;
    className: string;
}

/* -------------------------------------------------------------------------- */
/*                              Authentication                                */
/* -------------------------------------------------------------------------- */

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;

    user: AuthUser;
}

export interface AuthUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    roleId: UserRole;
}

/* -------------------------------------------------------------------------- */
/*                                  RBAC                                      */
/* -------------------------------------------------------------------------- */

export type UserRole =
    | "USER"
    | "MANAGER"
    | "ADMIN";

/* -------------------------------------------------------------------------- */
/*                              Component Props                               */
/* -------------------------------------------------------------------------- */

export interface LoginProps {
    onLogin?: (
        data: LoginFormData
    ) => Promise<void> | void;
}

export interface LoginFormProps {
    onSubmit: (
        data: LoginFormData
    ) => Promise<void> | void;
}

export interface LoginBannerProps {
    content: LoginContent;
    features: LoginFeature[];
}

