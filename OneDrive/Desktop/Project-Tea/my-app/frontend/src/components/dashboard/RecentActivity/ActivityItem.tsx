import { motion } from "framer-motion";

import type{
    Activity,
} from "./recent-activity.types";

import {
    TYPE_COLORS,
} from "./recent-activity.utils";

interface Props {
    activity: Activity;
}

const ActivityItem = ({
    activity,
}: Props) => {

    const Icon = activity.icon;

    return (

        <motion.div
            whileHover={{
                x: 4,
            }}
            className="
                flex
                items-start
                gap-4
                rounded-xl
                border
                border-[#2B2622]
                bg-[#1B1715]
                p-4
            "
        >

            <div
                className={`
                    rounded-xl
                    p-3
                    ${TYPE_COLORS[activity.type]}
                `}
            >

                {Icon && (
                    <Icon size={20} />
                )}

            </div>

            <div className="flex-1">

                <div className="flex items-center justify-between">

                    <h3 className="font-semibold text-white">
                        {activity.title}
                    </h3>

                    <span className="text-xs text-gray-500">
                        {activity.time}
                    </span>

                </div>

                <p className="mt-2 text-sm text-gray-400">
                    {activity.description}
                </p>

            </div>

        </motion.div>

    );
};

export default ActivityItem;