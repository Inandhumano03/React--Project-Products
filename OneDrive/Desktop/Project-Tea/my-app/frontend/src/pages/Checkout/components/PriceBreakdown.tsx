import { Receipt } from "lucide-react";

import type {
    CheckoutSummary,
} from "../checkout.types";

import {
    formatCurrency,
} from "../checkout.utils";

interface PriceBreakdownProps {

    summary: CheckoutSummary;

}

const PriceBreakdown = ({
    summary,
}: PriceBreakdownProps) => {

    return (

        <section
            className="
                rounded-3xl
                border
                border-white/10
                bg-[#111827]
                p-6
            "
        >

            {/* -------------------------------------------------------------- */}
            {/* Header                                                        */}
            {/* -------------------------------------------------------------- */}

            <div className="mb-6 flex items-center gap-3">

                <Receipt
                    size={22}
                    className="text-amber-400"
                />

                <h2
                    className="
                        text-xl
                        font-bold
                        text-white
                    "
                >
                    Price Breakdown
                </h2>

            </div>

            {/* -------------------------------------------------------------- */}
            {/* Pricing                                                       */}
            {/* -------------------------------------------------------------- */}

            <div className="space-y-4">

                {/* Subtotal */}

                <PriceRow
                    label="Subtotal"
                    value={formatCurrency(
                        summary.subtotal,
                    )}
                />

                {/* Discount */}

                <PriceRow
                    label="Discount"
                    value={`- ${formatCurrency(
                        summary.discount,
                    )}`}
                    valueClassName="text-green-400"
                />

                {/* Tax */}

                <PriceRow
                    label="Tax"
                    value={formatCurrency(
                        summary.tax,
                    )}
                />

                {/* Shipping */}

                <PriceRow
                    label="Shipping"
                    value={formatCurrency(
                        summary.shipping,
                    )}
                />

            </div>

            {/* -------------------------------------------------------------- */}
            {/* Divider                                                       */}
            {/* -------------------------------------------------------------- */}

            <div className="my-6 border-t border-white/10" />

            {/* Grand Total */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                "
            >

                <div>

                    <p className="text-sm text-zinc-400">

                        Grand Total

                    </p>

                    <h3
                        className="
                            mt-1
                            text-3xl
                            font-bold
                            text-amber-400
                        "
                    >

                        {formatCurrency(
                            summary.grandTotal,
                        )}

                    </h3>

                </div>

                <div
                    className="
                        rounded-full
                        bg-green-500/10
                        px-4
                        py-2
                        text-sm
                        font-semibold
                        text-green-400
                    "
                >

                    Secure Payment

                </div>

            </div>

        </section>

    );

};

export default PriceBreakdown;

/* -------------------------------------------------------------------------- */
/*                              Price Row                                     */
/* -------------------------------------------------------------------------- */

interface PriceRowProps {

    label: string;

    value: string;

    valueClassName?: string;

}

const PriceRow = ({
    label,
    value,
    valueClassName = "text-white",
}: PriceRowProps) => (

    <div
        className="
            flex
            items-center
            justify-between
        "
    >

        <span
            className="
                text-sm
                text-zinc-400
            "
        >
            {label}
        </span>

        <span
            className={`
                text-sm
                font-semibold
                ${valueClassName}
            `}
        >
            {value}
        </span>

    </div>

);