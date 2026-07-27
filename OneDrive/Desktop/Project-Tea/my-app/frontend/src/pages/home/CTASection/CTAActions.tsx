import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Button from "../../../components/common/Button";

import type { CTAActionsProps } from "./cta.types";
import { CTA_ACTION_ICONS } from "./cta.utils";

const CTAActions = ({
    buttons,
}: CTAActionsProps) => {
    return (
        <div
            className="
                mt-8
                flex
                flex-wrap
                items-center
                gap-4
            "
        >
            {buttons.map((button) => {
                const Icon =
                    CTA_ACTION_ICONS[button.label as keyof typeof CTA_ACTION_ICONS];

                const buttonContent = (
                    <Button
                        variant={button.variant}
                        size="lg"
                        className="
        group
        h-14
        rounded-full
        px-8
        bg-amber-600
        text-white
        hover:bg-amber-500
        transition-all
        duration-300
    "
                    >
                        <div className="flex w-full items-center justify-between">
                            <div className="flex items-center gap-3">
                                {Icon && <Icon size={20} />}
                                <span className="text-lg font-semibold">
                                    {button.label}
                                </span>
                            </div>

                            <ArrowRight
                                size={20}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </div>
                    </Button>
                );

                return (
                    <motion.div
                        key={button.id}
                        whileHover={{
                            scale: 1.03,
                        }}
                        whileTap={{
                            scale: 0.98,
                        }}
                    >
                        {button.external ? (
                            <a
                                href={button.href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {buttonContent}
                            </a>
                        ) : (
                            <Link to={button.href}>
                                {buttonContent}
                            </Link>
                        )}
                    </motion.div>
                );
            })}
        </div>
    );
};

export default CTAActions;