import { CheckCircle2, Coffee, Sparkles } from "lucide-react";

import type{
    FloatingDecoration,
    NewsletterBenefit,
    NewsletterContent,
} from "./newsletter.types";

/* -------------------------------------------------------------------------- */
/*                              Section Content                               */
/* -------------------------------------------------------------------------- */

export const NEWSLETTER_CONTENT: NewsletterContent = {
    badge: "Stay Connected",
    title: "Join Our Coffee Community",
    subtitle:
        "Subscribe to receive exclusive offers, freshly brewed recipes, event updates, and the latest café news delivered straight to your inbox.",
};

/* -------------------------------------------------------------------------- */
/*                                 Benefits                                   */
/* -------------------------------------------------------------------------- */

export const NEWSLETTER_BENEFITS: NewsletterBenefit[] = [
    {
        id: 1,
        title: "Exclusive Member Discounts",
        description:
            "Get access to special offers available only to subscribers.",
    },
    {
        id: 2,
        title: "Weekly Coffee Recipes",
        description:
            "Learn how to recreate our signature drinks at home.",
    },
    {
        id: 3,
        title: "New Menu Announcements",
        description:
            "Be the first to discover seasonal drinks and desserts.",
    },
    {
        id: 4,
        title: "Events & Workshops",
        description:
            "Receive invitations to coffee tasting sessions and community events.",
    },
];

/* -------------------------------------------------------------------------- */
/*                          Floating Decorations                              */
/* -------------------------------------------------------------------------- */

export const NEWSLETTER_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,
        icon: <Coffee size={34} />,
        className:
            "top-10 left-10 text-amber-400/20",
    },
    {
        id: 2,
        icon: <Sparkles size={28} />,
        className:
            "bottom-12 right-16 text-orange-300/20",
    },
    {
        id: 3,
        icon: <CheckCircle2 size={26} />,
        className:
            "top-1/2 right-8 text-emerald-400/20",
    },
];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const getNewsletterContent = () =>
    NEWSLETTER_CONTENT;

export const getNewsletterBenefits = () =>
    NEWSLETTER_BENEFITS;

export const getNewsletterBenefitById = (
    id: number
) =>
    NEWSLETTER_BENEFITS.find(
        (benefit) => benefit.id === id
    );

export const getNewsletterBenefitByTitle = (
    title: string
) =>
    NEWSLETTER_BENEFITS.find(
        (benefit) =>
            benefit.title.toLowerCase() ===
            title.toLowerCase()
    );

/* -------------------------------------------------------------------------- */
/*                              Future API                                    */
/* -------------------------------------------------------------------------- */

export async function fetchNewsletterData() {
    // Future API integration
    //
    // Example:
    // return axios.get("/newsletter");
    //
    // Response:
    // {
    //    content,
    //    benefits
    // }

    return Promise.resolve({
        content: NEWSLETTER_CONTENT,
        benefits: NEWSLETTER_BENEFITS,
    });
}