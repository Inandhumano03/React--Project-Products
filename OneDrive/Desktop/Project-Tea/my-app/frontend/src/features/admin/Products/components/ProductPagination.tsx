import { ChevronLeft, ChevronRight } from "lucide-react";

import type { ProductPaginationProps } from "../product.types";

const ProductPagination = ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    onPageSizeChange,
}: ProductPaginationProps) => {
    const pages = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    );

    return (
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111827] px-6 py-4 md:flex-row">

            <div className="flex items-center gap-3">

                {onPageSizeChange && (
                    <>
                        <span className="text-sm text-gray-400">
                            Rows per page
                        </span>

                        <select
                            value={pageSize}
                            onChange={(e) =>
                                onPageSizeChange(Number(e.target.value))
                            }
                            className="rounded-lg border border-white/10 bg-[#1f2937] px-3 py-2 text-white outline-none"
                        >
                            {[5, 10, 20, 50].map((size) => (
                                <option
                                    key={size}
                                    value={size}
                                >
                                    {size}
                                </option>
                            ))}
                        </select>
                    </>
                )}

            </div>

            <div className="flex items-center gap-2">

                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronLeft size={18} />
                </button>

                {pages.map((page) => (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        className={`h-10 w-10 rounded-lg transition ${
                            currentPage === page
                                ? "bg-amber-500 font-semibold text-black"
                                : "border border-white/10 text-gray-300 hover:bg-white/10"
                        }`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronRight size={18} />
                </button>

            </div>

        </div>
    );
};

export default ProductPagination;