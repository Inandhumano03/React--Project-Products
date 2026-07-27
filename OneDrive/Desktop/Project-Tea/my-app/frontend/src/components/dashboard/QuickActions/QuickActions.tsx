import DashboardCard from "../DashboardCard";
import QuickActionButton from "./QuickActionButton";

import {
    QUICK_ACTIONS,
} from "./quick-actions.utils";

import type{
    QuickActionsProps,
} from "./quick-actions.types";

const QuickActions = ({
    actions = QUICK_ACTIONS,
}: Partial<QuickActionsProps>) => {
    return (
        <DashboardCard
            title="Quick Actions"
            subtitle="Frequently used actions"
        >
            <div className="space-y-3">

                {actions.map((action) => (

                    <QuickActionButton
                        key={action.id}
                        action={action}
                    />

                ))}

            </div>
        </DashboardCard>
    );
};

export default QuickActions;