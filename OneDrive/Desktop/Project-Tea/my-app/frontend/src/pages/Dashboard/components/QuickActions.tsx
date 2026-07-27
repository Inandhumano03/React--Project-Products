import { ArrowRight } from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";

import {
    QUICK_ACTIONS,
} from "../dashboard.utils";

interface QuickActionsProps {
    onActionClick?: (path: string) => void;
}

const QuickActions = ({
    onActionClick,
}: QuickActionsProps) => {

    const handleClick = (path: string) => {

        if (path === "add-product") {

            onActionClick?.("/dashboard/products");

            return;

        }

        onActionClick?.(path);

    };

    return (

        <DashboardCard
            title="Quick Actions"
            subtitle="Frequently used shortcuts"
        >

            <div
                className="
                    grid
                    grid-cols-2
                    gap-4
                "
            >

                {QUICK_ACTIONS.map((action) => {

                    const Icon = action.icon;

                    return (

                        <button
                            key={action.title}
                            onClick={() =>
                                handleClick(action.path)
                            }
                            className="
                                group
                                flex
                                flex-col
                                items-start
                                rounded-xl
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-4
                                transition-all
                                duration-300
                                hover:border-amber-500
                                hover:bg-[#211D1A]
                            "
                        >

                            <div
                                className="
                                    mb-4
                                    rounded-lg
                                    bg-amber-500/10
                                    p-3
                                    transition
                                    group-hover:bg-amber-500
                                "
                            >

                                <Icon
                                    size={22}
                                    className="
                                        text-amber-400
                                        transition
                                        group-hover:text-black
                                    "
                                />

                            </div>

                            <span
                                className="
                                    text-sm
                                    font-semibold
                                    text-white
                                "
                            >
                                {action.title}
                            </span>

                            <div
                                className="
                                    mt-3
                                    flex
                                    items-center
                                    gap-2
                                    text-xs
                                    text-gray-400
                                    transition
                                    group-hover:text-amber-400
                                "
                            >

                                Open

                                <ArrowRight
                                    size={14}
                                    className="
                                        transition-transform
                                        group-hover:translate-x-1
                                    "
                                />

                            </div>

                        </button>

                    );

                })}

            </div>

        </DashboardCard>

    );

};

export default QuickActions;