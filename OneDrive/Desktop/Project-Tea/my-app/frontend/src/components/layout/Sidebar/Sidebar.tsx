import SidebarFooter from "./SidebarFooter";
import SidebarLogo from "./SidebarLogo";
import SidebarNav from "./SidebarNav";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import {
    SIDEBAR_FOOTER,
    SIDEBAR_MENU,
} from "./sidebar.utils";

import type { SidebarProps } from "./sidebar.types";

const Sidebar = ({
    collapsed = false,
}: SidebarProps) => {
    const navigate = useNavigate();

    const { logout } = useAuth();
    const footerItems = SIDEBAR_FOOTER.map((item) => {
        if (item.title === "Logout") {
            return {
                ...item,
                onClick: () => {
                    logout();
                    navigate("/login", {
                        replace: true,
                    });
                },
            };
        }

        return item;
    });
    return (
        <aside
            className={`
                sticky
                top-0
                flex
                h-screen
                flex-col
                border-r
                border-[#2B2622]
                bg-[#171412]
                transition-all
                duration-300
                ${collapsed
                    ? "w-20"
                    : "w-72"
                }
            `}
        >
            <SidebarLogo
                collapsed={collapsed}
            />

            <SidebarNav
                items={SIDEBAR_MENU}
                collapsed={collapsed}
            />

            <SidebarFooter
                footerItems={footerItems}
                collapsed={collapsed}
            />
        </aside>
    );
};

export default Sidebar;