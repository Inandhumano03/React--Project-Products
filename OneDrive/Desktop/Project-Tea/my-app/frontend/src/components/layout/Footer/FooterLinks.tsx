import { Link, useNavigate, useLocation } from "react-router-dom";

import type { FooterLinksProps } from "./footer.types";

const FooterLinks = ({
    sections,
}: FooterLinksProps) => {

    const navigate = useNavigate();

    const location = useLocation();

    const handleNavigation = (
        href: string,
    ) => {

        if (!href.startsWith("/#")) {
            navigate(href);
            return;
        }

        const id = href.replace("/#", "");

        if (location.pathname === "/") {

            document
                .getElementById(id)
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });

            return;
        }

        navigate(href);

    };

    return (
        <>
            {sections.map((section) => (
                <div
                    key={section.title}
                    className="space-y-5"
                >
                    <h3
                        className="
                            text-lg
                            font-semibold
                            text-white
                        "
                    >
                        {section.title}
                    </h3>

                    <ul className="space-y-3">

                        {section.links.map((link) => (

                            <li key={link.label}>

                                {link.href.startsWith("/#") ? (

                                    <button
                                        onClick={() =>
                                            handleNavigation(
                                                link.href,
                                            )
                                        }
                                        className="
                                            text-sm
                                            text-zinc-400
                                            transition-colors
                                            duration-300
                                            hover:text-amber-400
                                        "
                                    >
                                        {link.label}
                                    </button>

                                ) : (

                                    <Link
                                        to={link.href}
                                        className="
                                            text-sm
                                            text-zinc-400
                                            transition-colors
                                            duration-300
                                            hover:text-amber-400
                                        "
                                    >
                                        {link.label}
                                    </Link>

                                )}

                            </li>

                        ))}

                    </ul>

                </div>
            ))}
        </>
    );
};

export default FooterLinks;