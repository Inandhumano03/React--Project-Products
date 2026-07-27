import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import logo from "../../../assets/images/logo.png";

import { ROUTES } from "../../constants/routes";
import { BRAND } from "../../constants/brands";

import type { LogoProps } from "./navbar.types";

const Logo = ({
    compact = false,
    className = "",
}: LogoProps) => {
    return (
        <Link
            to={ROUTES.HOME}
            aria-label={`${BRAND.name} Home`}
            className={`inline-flex items-center gap-4 ${className}`}
        >
            {/* Logo */}

            <motion.div
                whileHover={{
                    scale: 1.08,
                    rotate: -2,
                }}
                transition={{
                    duration: 0.25,
                }}
                className="flex items-center justify-center"
            >
                <img
                    src={logo}
                    alt={BRAND.name}
                    className="
                        h-20
                        w-20
                        object-contain
                        drop-shadow-2xl
                    "
                />
            </motion.div>

            {/* Brand */}

            {!compact && (
                <div className="flex flex-col">
                    <span
                        className="
                            font-serif
                            text-4xl
                            font-bold
                            tracking-wide
                            text-white
                            leading-none
                        "
                    >
                        {BRAND.name}
                    </span>

                    <span
                        className="
                            mt-1
                            text-sm
                            uppercase
                            tracking-[0.45em]
                            text-amber-400
                            font-semibold
                        "
                    >
                        PREMIUM COFFEE
                    </span>
                </div>
            )}
        </Link>
    );
};

export default Logo;