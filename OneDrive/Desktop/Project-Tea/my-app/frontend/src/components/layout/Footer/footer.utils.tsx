import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaYoutube,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

import { BRAND, ROUTES } from "../../constants";

import type {
    FooterLinksSection,
    FooterSocial,
} from "./footer.types";

export const FOOTER_LINKS: FooterLinksSection[] = [
    {
        title: "Company",
        links: [
            {
                label: "Home",
                href: "/",
            },
            {
                label: "Menu",
                href: ROUTES.MENU,
            },
            {
                label: "About",
                href: "/#about",
            },
            {
                label: "Contact",
                href: "/#contact",
            },
        ],
    },

    {
        title: "Support",
        links: [
            {
                label: "My Account",
                href: ROUTES.PROFILE,
            },
            {
                label: "Cart",
                href: ROUTES.CART,
            },
            // {
            //     label: "Checkout",
            //     href: ROUTES.CHECKOUT,
            // },
            {
                label: "Payment",
                href: ROUTES.PAYMENT,
            },
        ],
    },

    {
        title: "Legal",
        links: [
            {
                label: "Privacy Policy",
                href: "/privacy",
            },
            {
                label: "Terms & Conditions",
                href: "/terms",
            },
            {
                label: "Cookies",
                href: "/cookies",
            },
        ],
    },
];

export const FOOTER_SOCIALS: FooterSocial[] = [
    {
        label: "Instagram",
        href: BRAND.instagram,
        icon: <FaInstagram size={18} />,
    },
    {
        label: "Facebook",
        href: BRAND.facebook,
        icon: <FaFacebook size={18} />,
    },
    {
        label: "Twitter",
        href: BRAND.twitter,
        icon: <FaXTwitter size={18} />,
    },
    {
        label: "LinkedIn",
        href: BRAND.linkedin,
        icon: <FaLinkedin size={18} />,
    },
    {
        label: "YouTube",
        href: BRAND.youtube,
        icon: <FaYoutube size={18} />,
    },
];