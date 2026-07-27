import type { ReactNode } from "react";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface ProductModalProps {
    open: boolean;
    title: string;
    children: ReactNode;
    onClose: () => void;
    footer?: ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
};

const ProductModal = ({
    open,
    title,
    children,
    footer,
    onClose,
    size = "lg",
}: ProductModalProps) => {

    useEffect(() => {

        if (!open) return;

        const handleKeyDown = (
            event: KeyboardEvent
        ) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );

            document.body.style.overflow = "";
        };

    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="
                        fixed
                        inset-0
                        z-50
                        flex
                        items-center
                        justify-center
                        bg-black/70
                        backdrop-blur-sm
                        p-4
                        overflow-y-auto
                    "
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                        className={`
                            ${sizeClasses[size]}
                            w-full
                            max-h-[90vh]
                            rounded-3xl
                            border
                            border-white/10
                            bg-neutral-900
                            shadow-2xl
                            flex
                            flex-col
                            overflow-hidden
                        `}
                    >

                        {/* Header */}

                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                border-b
                                border-white/10
                                px-6
                                py-5
                                shrink-0
                            "
                        >
                            <h2
                                className="
                                    text-xl
                                    font-semibold
                                    text-white
                                "
                            >
                                {title}
                            </h2>

                            <button
                                type="button"
                                onClick={onClose}
                                className="
                                    rounded-lg
                                    p-2
                                    text-gray-400
                                    transition
                                    hover:bg-white/10
                                    hover:text-white
                                "
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Scrollable Body */}

                        <div
                            className="
                                flex-1
                                overflow-y-auto
                                px-6
                                py-6
                            "
                        >
                            {children}
                        </div>

                        {/* Footer */}

                        {footer && (
                            <div
                                className="
                                    flex
                                    justify-end
                                    gap-3
                                    border-t
                                    border-white/10
                                    px-6
                                    py-5
                                    shrink-0
                                    bg-neutral-900
                                "
                            >
                                {footer}
                            </div>
                        )}

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ProductModal;