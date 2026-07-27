import { motion } from "framer-motion";
import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (
        page: number
    ) => void;
}

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) => {

    if (totalPages <= 1) {
        return null;
    }

    return (
        <motion.div
            initial={{
                opacity: 0,
            }}
            animate={{
                opacity: 1,
            }}
            transition={{
                delay: 0.4,
            }}
            className="
                mt-16
                flex
                flex-wrap
                items-center
                justify-center
                gap-3
            "
        >

            {/* Previous */}

            <button
                disabled={currentPage === 1}
                onClick={() =>
                    onPageChange(currentPage - 1)
                }
                className="
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-white/10
                    bg-white/5
                    px-5
                    py-3
                    text-neutral-300
                    backdrop-blur-xl
                    transition-all
                    hover:border-amber-500
                    hover:text-white
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                "
            >
                <ChevronLeft size={18} />

                Previous
            </button>

            {/* Pages */}

            {Array.from(
                {
                    length: totalPages,
                },
                (_, index) => {

                    const page =
                        index + 1;

                    const active =
                        page === currentPage;

                    return (

                        <motion.button
                            key={page}
                            whileHover={{
                                scale: 1.08,
                            }}
                            whileTap={{
                                scale: 0.95,
                            }}
                            onClick={() =>
                                onPageChange(page)
                            }
                            className={`
                                h-12
                                w-12
                                rounded-full
                                text-sm
                                font-bold
                                transition-all

                                ${
                                    active
                                        ? `
                                            bg-gradient-to-r
                                            from-amber-500
                                            to-orange-500
                                            text-white
                                            shadow-xl
                                            shadow-amber-500/40
                                        `
                                        : `
                                            border
                                            border-white/10
                                            bg-white/5
                                            text-neutral-400
                                            backdrop-blur-xl
                                            hover:border-amber-500
                                            hover:text-white
                                        `
                                }
                            `}
                        >
                            {page}
                        </motion.button>

                    );

                })}

            {/* Next */}

            <button
                disabled={
                    currentPage === totalPages
                }
                onClick={() =>
                    onPageChange(currentPage + 1)
                }
                className="
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-white/10
                    bg-white/5
                    px-5
                    py-3
                    text-neutral-300
                    backdrop-blur-xl
                    transition-all
                    hover:border-amber-500
                    hover:text-white
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                "
            >
                Next

                <ChevronRight size={18} />
            </button>

        </motion.div>
    );
};

export default Pagination;