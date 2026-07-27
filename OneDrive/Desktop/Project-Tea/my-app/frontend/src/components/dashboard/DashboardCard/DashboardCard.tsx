import type { DashboardCardProps } from "./dashboard-card.types";

import { DEFAULT_CARD_CLASS } from "./dashboard-card.utils";

const DashboardCard = ({
    title,
    subtitle,
    children,
    action,
    className = "",
}: DashboardCardProps) => {
    return (
        <section
            className={`
                ${DEFAULT_CARD_CLASS}
                ${className}
            `}
        >
            {/* Header */}

            <div
                className="
                    flex
                    items-start
                    justify-between
                    border-b
                    border-[#2B2622]
                    px-6
                    py-5
                "
            >
                <div>

                    <h2 className="text-lg font-semibold text-white">
                        {title}
                    </h2>

                    {subtitle && (
                        <p className="mt-1 text-sm text-gray-400">
                            {subtitle}
                        </p>
                    )}

                </div>

                {action && (
                    <div>
                        {action}
                    </div>
                )}
            </div>

            {/* Body */}

            <div className="p-6">
                {children}
            </div>
        </section>
    );
};

export default DashboardCard;