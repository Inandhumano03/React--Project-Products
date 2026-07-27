import {
    FileText,
    ShoppingBag,
    CreditCard,
    RotateCcw,
    Scale,
    ShieldCheck,
} from "lucide-react";

import Container from "../../components/common/Container";

const sections = [
    {
        icon: <FileText size={24} />,
        title: "Acceptance of Terms",
        content:
            "By accessing or using Brew Haven, you acknowledge that you have read, understood, and agree to comply with these Terms & Conditions. If you do not agree, please discontinue use of our services.",
    },
    {
        icon: <ShoppingBag size={24} />,
        title: "Orders & Availability",
        content:
            "All orders are subject to product availability, order confirmation, and successful payment verification. We reserve the right to refuse or cancel any order due to stock limitations or pricing errors.",
    },
    {
        icon: <CreditCard size={24} />,
        title: "Pricing & Payments",
        content:
            "Product prices displayed on Brew Haven are subject to change without prior notice. Applicable taxes and delivery charges will be calculated during checkout before payment confirmation.",
    },
    {
        icon: <RotateCcw size={24} />,
        title: "Cancellation & Refund Policy",
        content:
            "Orders may be cancelled before preparation begins. Once preparation has started, cancellations may not be possible. Approved refunds will be processed according to our refund policy.",
    },
    {
        icon: <Scale size={24} />,
        title: "Limitation of Liability",
        content:
            "Brew Haven shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website, products, or services, except where required by applicable law.",
    },
];

const Terms = () => {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#0B0B0B] py-24 text-white">

            {/* Background */}

            <div className="absolute inset-0 -z-10">

                <div className="absolute left-10 top-16 h-80 w-80 rounded-full bg-amber-500/10 blur-[140px]" />

                <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[170px]" />

            </div>

            <Container>

                {/* Hero */}

                <div className="mx-auto mb-20 max-w-4xl text-center">

                    <div
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            border
                            border-amber-500/30
                            bg-amber-500/10
                            px-5
                            py-2
                            text-sm
                            font-medium
                            text-amber-300
                        "
                    >

                        <ShieldCheck size={18} />

                        Terms & Conditions

                    </div>

                    <h1
                        className="
                            mt-8
                            bg-gradient-to-r
                            from-white
                            via-amber-200
                            to-orange-400
                            bg-clip-text
                            text-5xl
                            font-black
                            text-transparent
                            lg:text-6xl
                        "
                    >
                        Terms of Service
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">

                        These Terms & Conditions govern your access to and use
                        of Brew Haven's website, products, and services.
                        Please review them carefully before placing an order.

                    </p>

                </div>

                {/* Sections */}

                <div className="grid gap-8">

                    {sections.map((section) => (

                        <div
                            key={section.title}
                            className="
                                rounded-3xl
                                border
                                border-white/10
                                bg-white/5
                                p-8
                                backdrop-blur-xl
                                transition-all
                                duration-300
                                hover:border-amber-500/30
                                hover:bg-white/[0.06]
                            "
                        >

                            <div className="flex items-start gap-5">

                                <div
                                    className="
                                        flex
                                        h-14
                                        w-14
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-amber-500/15
                                        text-amber-400
                                    "
                                >
                                    {section.icon}
                                </div>

                                <div className="flex-1">

                                    <h2 className="mb-4 text-2xl font-bold">

                                        {section.title}

                                    </h2>

                                    <p className="leading-8 text-gray-400">

                                        {section.content}

                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Footer */}

                <div
                    className="
                        mt-16
                        rounded-3xl
                        border
                        border-amber-500/20
                        bg-gradient-to-r
                        from-amber-500/10
                        to-orange-500/10
                        p-8
                        text-center
                    "
                >

                    <ShieldCheck
                        size={42}
                        className="mx-auto text-amber-400"
                    />

                    <h2 className="mt-5 text-3xl font-bold">

                        Fair, Transparent & Secure

                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-gray-400">

                        Our goal is to provide a safe, transparent, and enjoyable
                        shopping experience. If you have any questions regarding
                        these Terms & Conditions, our support team is always
                        available to assist you.

                    </p>

                    <p className="mt-6 font-semibold text-amber-400">

                        support@brewhaven.com

                    </p>

                </div>

            </Container>

        </section>
    );
};

export default Terms;