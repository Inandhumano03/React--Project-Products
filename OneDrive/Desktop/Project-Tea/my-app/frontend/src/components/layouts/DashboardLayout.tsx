import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";

const DashboardLayout = () => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="flex min-h-screen bg-[#0B0908]">
            {/* Sidebar */}

            <Sidebar
                collapsed={collapsed}
            />

            {/* Main Content */}

            <div
                className={`
                    flex
                    min-h-screen
                    flex-1
                    flex-col
                    overflow-hidden
                    transition-all
                    duration-300
                `}
            >
                {/* Top Navigation */}

                <Topbar
                    title="Dashboard"
                />

                {/* Page Content */}

                <main
                    className="
                        flex-1
                        overflow-y-auto
                        bg-[#0F0C0A]
                        p-6
                    "
                >
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;