import DashboardCard from "../DashboardCard";

import ActivityItem from "./ActivityItem";

import {
    RECENT_ACTIVITIES,
} from "./recent-activity.utils";

import type{
    RecentActivityProps,
} from "./recent-activity.types";

const RecentActivity = ({
    activities = RECENT_ACTIVITIES,
}: Partial<RecentActivityProps>) => {

    return (

        <DashboardCard
            title="Recent Activity"
            subtitle="Latest updates"
        >

            <div className="space-y-4">

                {activities.map((activity) => (

                    <ActivityItem
                        key={activity.id}
                        activity={activity}
                    />

                ))}

            </div>

        </DashboardCard>

    );
};

export default RecentActivity;