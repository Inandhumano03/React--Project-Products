import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                              Section Content                               */
/* -------------------------------------------------------------------------- */

export interface NewsletterContent {
    badge: string;
    title: string;
    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                                 Benefits                                   */
/* -------------------------------------------------------------------------- */

export interface NewsletterBenefit {
    id: number;
    title: string;
    description?: string;
}

/* -------------------------------------------------------------------------- */
/*                                Form Data                                   */
/* -------------------------------------------------------------------------- */

export interface NewsletterFormData {
    email: string;
}

/* -------------------------------------------------------------------------- */
/*                            Floating Decorations                            */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {
    id: number;
    icon: ReactNode;
    className: string;
}

/* -------------------------------------------------------------------------- */
/*                              Component Props                               */
/* -------------------------------------------------------------------------- */

export interface NewsletterBannerProps {
    benefits?: NewsletterBenefit[];
}

export interface NewsletterBenefitsProps {
    benefits: NewsletterBenefit[];
}

export interface NewsletterFormProps {
    onSubmit?: (data: NewsletterFormData) => void;
}