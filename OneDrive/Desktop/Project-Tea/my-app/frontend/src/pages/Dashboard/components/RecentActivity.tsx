import {
    Activity,
    ArrowRight,
    Clock3,
} from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";

import {
    RECENT_ACTIVITIES,
} from "../dashboard.utils";

const RecentActivity = () => {

    return (

        <DashboardCard
            title="Recent Activity"
            subtitle="Latest updates across the system"
        >

            <div className="space-y-5">

                {RECENT_ACTIVITIES.map((activity, index) => (

                    <div
                        key={activity.id}
                        className="
                            relative
                            flex
                            gap-4
                        "
                    >

                        {/* Timeline */}

                        <div
                            className="
                                flex
                                flex-col
                                items-center
                            "
                        >

                            <div
                                className="
                                    flex
                                    h-10
                                    w-10
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-amber-500/10
                                "
                            >

                                <Activity
                                    size={18}
                                    className="text-amber-400"
                                />

                            </div>

                            {index !==
                                RECENT_ACTIVITIES.length - 1 && (

                                <div
                                    className="
                                        mt-2
                                        h-full
                                        w-px
                                        bg-[#2B2622]
                                    "
                                />

                            )}

                        </div>

                        {/* Content */}

                        <div
                            className="
                                flex-1
                                rounded-xl
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-4
                                transition-all
                                duration-300
                                hover:border-amber-500/30
                            "
                        >

                            <div
                                className="
                                    flex
                                    items-start
                                    justify-between
                                    gap-4
                                "
                            >

                                <div>

                                    <h4
                                        className="
                                            text-sm
                                            font-semibold
                                            text-white
                                        "
                                    >
                                        {activity.title}
                                    </h4>

                                    <p
                                        className="
                                            mt-2
                                            text-sm
                                            leading-relaxed
                                            text-gray-400
                                        "
                                    >
                                        {activity.description}
                                    </p>

                                </div>

                            </div>

                            <div
                                className="
                                    mt-4
                                    flex
                                    items-center
                                    gap-2
                                    text-xs
                                    text-gray-500
                                "
                            >

                                <Clock3 size={14} />

                                {activity.time}

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {/* Footer */}

            <button
                className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    text-sm
                    font-medium
                    text-amber-400
                    transition
                    hover:text-amber-300
                "
            >

                View Activity Log

                <ArrowRight size={16} />

            </button>

        </DashboardCard>

    );

};

export default RecentActivity;