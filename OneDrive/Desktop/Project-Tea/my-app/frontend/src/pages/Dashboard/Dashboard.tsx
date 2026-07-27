import {
    DASHBOARD_SUBTITLE,
    DASHBOARD_TITLE,
} from "./dashboard.utils";

import {
    DashboardHeader,
    DashboardStats,
    RevenueChart,
    RecentOrders,
    QuickActions,
    LowStock,
    RecentActivity,
} from "./components";
import { useNavigate } from "react-router-dom";
const Dashboard = () => {
    const navigate=useNavigate();
    return (

        <div className="space-y-8">

            {/* Header */}

            <DashboardHeader
                title={DASHBOARD_TITLE}
                subtitle={DASHBOARD_SUBTITLE}
            />

            {/* Statistics */}

            <DashboardStats />

            {/* Dashboard Content */}

            <section
                className="
                    grid
                    grid-cols-1
                    gap-6
                    xl:grid-cols-3
                "
            >

                {/* Left */}

                <div
                    className="
                        space-y-6
                        xl:col-span-2
                    "
                >

                    <RevenueChart />

                    <RecentOrders />

                </div>

                {/* Right */}

                <div className="space-y-6">

                    <QuickActions
                        onActionClick={(path) => navigate(path)}
                    />

                    <LowStock />

                    <RecentActivity />

                </div>

            </section>

        </div>

    );

};

export default Dashboard;