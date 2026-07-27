import type { ComponentType } from "react";
import type{ LucideIcon } from "lucide-react";
import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                Contact Content                             */
/* -------------------------------------------------------------------------- */

export interface ContactContent {
    badge: string;
    title: string;
    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                               Contact Details                              */
/* -------------------------------------------------------------------------- */

export interface ContactInfoItem {
    id: number;
    title: string;
    value: string;
    description?: string;
    icon: LucideIcon;
    href?: string;
}

/* -------------------------------------------------------------------------- */
/*                               Social Links                                 */
/* -------------------------------------------------------------------------- */


export interface ContactSocial {
    id: number;
    name: string;
    href: string;
    icon: ComponentType<any>;
}

/* -------------------------------------------------------------------------- */
/*                                   Map                                      */
/* -------------------------------------------------------------------------- */

export interface ContactMap {
    title: string;
    embedUrl: string;
}

/* -------------------------------------------------------------------------- */
/*                                Form Fields                                 */
/* -------------------------------------------------------------------------- */

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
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

export interface ContactProps {
    info?: ContactInfoItem[];
    socials?: ContactSocial[];
}

export interface ContactInfoProps {
    info: ContactInfoItem[];
    socials: ContactSocial[];
    map: ContactMap;
}

export interface ContactCardProps {
    item: ContactInfoItem;
}

export interface ContactSocialsProps {
    socials: ContactSocial[];
}

export interface ContactMapProps {
    map: ContactMap;
}

export interface ContactFormProps {
    onSubmit?: (data: ContactFormData) => void;
}