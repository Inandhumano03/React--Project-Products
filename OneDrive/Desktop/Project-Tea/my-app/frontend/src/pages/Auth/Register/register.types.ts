// register.types.ts

/* -------------------------------------------------------------------------- */
/*                              Role Type                                     */
/* -------------------------------------------------------------------------- */

export type UserRole = number;

/* -------------------------------------------------------------------------- */
/*                              Form Data                                     */
/* -------------------------------------------------------------------------- */

export interface RegisterFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    roleId: number;
    password: string;
    confirmPassword: string;
    terms: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              Banner Content                                */
/* -------------------------------------------------------------------------- */

export interface RegisterContent {
    badge: string;
    title: string;
    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                             Banner Features                                */
/* -------------------------------------------------------------------------- */

export interface RegisterFeature {
    id: number;
    title: string;
    description: string;
}

/* -------------------------------------------------------------------------- */
/*                            Role Option                                     */
/* -------------------------------------------------------------------------- */

export interface RoleOption {
    label: string;
    value: number;
}

/* -------------------------------------------------------------------------- */
/*                          Register Banner Props                             */
/* -------------------------------------------------------------------------- */

export interface RegisterBannerProps {
    content: RegisterContent;
    features: RegisterFeature[];
}

/* -------------------------------------------------------------------------- */
/*                           Register Form Props                              */
/* -------------------------------------------------------------------------- */

export interface RegisterFormProps {
    onSubmit: (
        data: RegisterFormData
    ) => Promise<void> | void;
}

/* -------------------------------------------------------------------------- */
/*                              Register Props                                */
/* -------------------------------------------------------------------------- */

export interface RegisterProps {
    onRegister?: (
        data: RegisterFormData
    ) => Promise<void> | void;
}

/* -------------------------------------------------------------------------- */
/*                          API Request Payload                               */
/* -------------------------------------------------------------------------- */

export interface RegisterRequest {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    roleId: number;
}

/* -------------------------------------------------------------------------- */
/*                          API Response                                      */
/* -------------------------------------------------------------------------- */

export interface RegisterResponse {
    message?: string;
    data?: unknown;
}

/* -------------------------------------------------------------------------- */
/*                           API Error Response                               */
/* -------------------------------------------------------------------------- */

export interface ApiErrorResponse {
    errorCode?: string;
    message?: string;
    hint?: {
        field?: string;
    };
}