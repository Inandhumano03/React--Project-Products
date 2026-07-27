import {
    Shield,
    Database,
    Lock,
    Users,
    Mail,
} from "lucide-react";

import Container from "../../components/common/Container";

const sections = [
    {
        icon: <Database size={24} />,
        title: "Information We Collect",
        content:
            "When you create an account or place an order, we may collect your name, email address, phone number, delivery address, and order details. This information helps us provide our services efficiently.",
    },
    {
        icon: <Users size={24} />,
        title: "How We Use Your Information",
        list: [
            "Process and deliver your orders.",
            "Provide customer support.",
            "Improve our website and services.",
            "Send order confirmations and updates.",
            "Personalize your shopping experience.",
        ],
    },
    {
        icon: <Lock size={24} />,
        title: "Data Security",
        content:
            "We use industry-standard security measures to safeguard your personal information. Sensitive information is protected using secure technologies and is accessible only to authorized personnel.",
    },
    {
        icon: <Shield size={24} />,
        title: "Third-Party Services",
        content:
            "We may work with trusted third-party providers for payment processing, cloud storage, analytics, and delivery services. These providers only receive the information necessary to perform their services.",
    },
    {
        icon: <Mail size={24} />,
        title: "Contact Us",
        content:
            "If you have any questions regarding this Privacy Policy or how your information is handled, please reach out to our support team.",
    },
];

const PrivacyPolicy = () => {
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

                        <Shield size={18} />

                        Privacy Policy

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
                        Your Privacy Matters
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">

                        At Brew Haven, protecting your personal information is
                        one of our highest priorities. This Privacy Policy
                        explains what information we collect, how we use it,
                        and the measures we take to keep it secure.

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

                                    {section.content && (

                                        <p className="leading-8 text-gray-400">

                                            {section.content}

                                        </p>

                                    )}

                                    {section.list && (

                                        <ul className="space-y-3">

                                            {section.list.map((item) => (

                                                <li
                                                    key={item}
                                                    className="flex items-start gap-3 text-gray-400"
                                                >

                                                    <span className="mt-2 h-2 w-2 rounded-full bg-amber-400" />

                                                    <span>{item}</span>

                                                </li>

                                            ))}

                                        </ul>

                                    )}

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

                    <Shield
                        size={42}
                        className="mx-auto text-amber-400"
                    />

                    <h2 className="mt-5 text-3xl font-bold">

                        We Respect Your Privacy

                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-gray-400">

                        We are committed to protecting your personal
                        information and ensuring transparency about how your
                        data is collected, stored, and used while you enjoy
                        Brew Haven.

                    </p>

                    <p className="mt-6 font-semibold text-amber-400">

                        support@brewhaven.com

                    </p>

                </div>

            </Container>

        </section>
    );
};

export default PrivacyPolicy;