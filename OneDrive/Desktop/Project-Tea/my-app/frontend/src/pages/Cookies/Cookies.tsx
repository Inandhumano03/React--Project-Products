import {
    Cookie,
    ShieldCheck,
    Settings,
    Database,
} from "lucide-react";

import Container from "../../components/common/Container";

const sections = [
    {
        icon: <Cookie size={24} />,
        title: "What Are Cookies?",
        content:
            "Cookies are small text files stored on your device to improve your browsing experience. They help us remember your preferences, keep you signed in, and personalize your experience across Brew Haven.",
    },
    {
        icon: <Database size={24} />,
        title: "Why We Use Cookies",
        list: [
            "Keep you logged into your account.",
            "Remember products in your shopping cart.",
            "Analyze website traffic and performance.",
            "Improve website speed and user experience.",
            "Personalize recommendations and offers.",
        ],
    },
    {
        icon: <Settings size={24} />,
        title: "Managing Cookies",
        content:
            "You can disable or remove cookies at any time from your browser settings. Please note that some website features, including shopping cart functionality and saved preferences, may not work correctly after disabling cookies.",
    },
    {
        icon: <ShieldCheck size={24} />,
        title: "Your Privacy",
        content:
            "We never use cookies to collect sensitive personal information without your consent. Our cookies are used solely to provide a secure, reliable, and personalized shopping experience.",
    },
];

const Cookies = () => {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#0B0B0B] py-24 text-white">

            {/* Background Glow */}

            <div className="absolute inset-0 -z-10">

                <div className="absolute left-10 top-16 h-72 w-72 rounded-full bg-amber-500/10 blur-[130px]" />

                <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[160px]" />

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

                        <Cookie size={18} />

                        Cookie Policy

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
                        Cookies & Privacy
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
                        We use cookies to deliver a faster, safer and more
                        personalized experience while you explore Brew Haven.
                        This page explains what cookies are, why we use them,
                        and how you can manage them.
                    </p>

                </div>

                {/* Cards */}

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

                                        <ul className="space-y-3 text-gray-400">

                                            {section.list.map((item) => (

                                                <li
                                                    key={item}
                                                    className="flex items-start gap-3"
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

                    <h2 className="text-3xl font-bold">

                        Questions about Cookies?

                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-gray-400">

                        If you have any questions regarding our Cookie Policy,
                        privacy practices, or data protection, please contact
                        our support team. We're happy to help.

                    </p>

                    <p className="mt-6 font-semibold text-amber-400">

                        support@brewhaven.com

                    </p>

                </div>

            </Container>

        </section>
    );
};

export default Cookies;