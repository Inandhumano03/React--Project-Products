import { motion } from "framer-motion";

import logo from "../../../assets/images/logo.png";

import type { SidebarLogoProps } from "./sidebar.types";

const SidebarLogo = ({
    collapsed = false,
}: SidebarLogoProps) => {
    return (
        <div
            className="
                flex
                items-center
                border-b
                border-[#2B2622]
                px-6
                py-8
            "
        >
            {/* Logo */}

            <motion.div
                whileHover={{
                    scale: 1.08,
                    rotate: -2,
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                }}
                className="
                    flex
                    items-center
                    justify-center
                    flex-shrink-0
                "
            >
                <img
                    src={logo}
                    alt="Brew Haven"
                    className="
                        h-24
                        w-24
                        object-contain
                        drop-shadow-2xl
                    "
                />
            </motion.div>

            {/* Text */}

            {!collapsed && (
                <motion.div
                    initial={{
                        opacity: 0,
                        x: -10,
                    }}
                    animate={{
                        opacity: 1,
                        x: 0,
                    }}
                    transition={{
                        duration: 0.25,
                    }}
                    className="ml-5"
                >
                    <h1
                        className="
                            text-3xl
                            font-serif
                            font-bold
                            tracking-wide
                            text-white
                            leading-none
                        "
                    >
                        Brew Haven
                    </h1>

                    <p
                        className="
                            mt-2
                            text-sm
                            font-semibold
                            uppercase
                            tracking-[0.35em]
                            text-amber-400
                        "
                    >
                        ADMIN DASHBOARD
                    </p>
                </motion.div>
            )}
        </div>
    );
};

export default SidebarLogo; 