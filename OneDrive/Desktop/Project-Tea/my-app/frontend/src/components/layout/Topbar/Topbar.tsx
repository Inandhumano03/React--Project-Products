
import NotificationButton from "./NotificationButton";
import AdminProfile from "./AdminProfile";

import {
    ADMIN_PROFILE,
    NOTIFICATIONS,
} from "./topbar.utils";

import type{ TopbarProps } from "./topbar.types";

const Topbar = ({
    title = "Dashboard",
}: TopbarProps) => {
    return (
        <header
            className="
                flex
                items-center
                justify-between
                border-b
                border-[#2B2622]
                bg-[#0F0C0A]
                px-6
                py-4
            "
        >
            <div>
                <h1 className="text-2xl font-bold text-white">
                    {title}
                </h1>

                <p className="text-sm text-gray-400">
                    Welcome back, Admin
                </p>
            </div>

            <div className="flex items-center gap-4">
                {/* <SearchBar /> */}

                <NotificationButton
                    notifications={NOTIFICATIONS}
                />

                <AdminProfile
                    profile={ADMIN_PROFILE}
                />
            </div>
        </header>
    );
};

export default Topbar;