import {
    Coffee,
    Mail,
    MapPin,
    Phone,
    Sparkles,
} from "lucide-react";

import {
    FaFacebook,
    FaInstagram,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

import type {
    ContactContent,
    ContactInfoItem,
    ContactMap,
    ContactSocial,
    FloatingDecoration,
} from "./contact.types";

/* -------------------------------------------------------------------------- */
/*                              Section Content                               */
/* -------------------------------------------------------------------------- */

export const CONTACT_CONTENT: ContactContent = {
    badge: "Get In Touch",
    title: "Let's Brew Something Amazing Together",
    subtitle:
        "Whether you're planning your next coffee break, hosting an event, or simply want to say hello, we'd love to hear from you.",
};

/* -------------------------------------------------------------------------- */
/*                              Contact Details                               */
/* -------------------------------------------------------------------------- */

export const CONTACT_INFO: ContactInfoItem[] = [
    {
        id: 1,
        title: "Visit Us",
        value: "123 Coffee Street, Coimbatore",
        description: "Open daily from 8:00 AM to 10:00 PM",
        icon: MapPin,
        href: "https://maps.google.com",
    },
    {
        id: 2,
        title: "Call Us",
        value: "+91 98765 43210",
        description: "We're happy to answer your questions.",
        icon: Phone,
        href: "tel:+919876543210",
    },
    {
        id: 3,
        title: "Email Us",
        value: "hello@brewhaven.com",
        description: "We'll get back within 24 hours.",
        icon: Mail,
        href: "mailto:hello@brewhaven.com",
    },
];

/* -------------------------------------------------------------------------- */
/*                               Social Links                                 */
/* -------------------------------------------------------------------------- */

export const CONTACT_SOCIALS: ContactSocial[] = [
    {
        id: 1,
        name: "Instagram",
        href: "https://instagram.com",
        icon: FaInstagram,
    },
    {
        id: 2,
        name: "Facebook",
        href: "https://facebook.com",
        icon: FaFacebook,
    },
    {
        id: 3,
        name: "Twitter",
        href: "https://x.com",
        icon: FaXTwitter,
    },
];

/* -------------------------------------------------------------------------- */
/*                                  Map                                       */
/* -------------------------------------------------------------------------- */

export const CONTACT_MAP: ContactMap = {
    title: "Find Us",
    embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.219278896252!2d76.955832!3d11.017219",
};

/* -------------------------------------------------------------------------- */
/*                          Floating Decorations                              */
/* -------------------------------------------------------------------------- */

export const CONTACT_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,
        icon: <Coffee size={30} />,
        className: "left-10 top-16 text-amber-400/20",
    },
    {
        id: 2,
        icon: <Sparkles size={26} />,
        className: "right-12 bottom-20 text-orange-300/20",
    },
];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const getContactContent = () => CONTACT_CONTENT;

export const getContactInfo = () => CONTACT_INFO;

export const getContactSocials = () => CONTACT_SOCIALS;

export const getContactMap = () => CONTACT_MAP;

export const getContactItemByTitle = (title: string) =>
    CONTACT_INFO.find(
        (item) =>
            item.title.toLowerCase() === title.toLowerCase()
    );

export const getSocialByName = (name: string) =>
    CONTACT_SOCIALS.find(
        (social) =>
            social.name.toLowerCase() === name.toLowerCase()
    );

/* -------------------------------------------------------------------------- */
/*                              Future API                                    */
/* -------------------------------------------------------------------------- */

export async function fetchContactData() {
    return Promise.resolve({
        content: CONTACT_CONTENT,
        info: CONTACT_INFO,
        socials: CONTACT_SOCIALS,
        map: CONTACT_MAP,
    });
}