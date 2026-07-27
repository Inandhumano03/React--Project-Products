import type{ SidebarNavProps } from "./sidebar.types";
import SidebarItem from "./SidebarItem";

const SidebarNav = ({
    items,
    collapsed = false,
}: SidebarNavProps) => {
    return (
        <nav
            className="
                flex-1
                space-y-2
                overflow-y-auto
                px-4
                py-6
            "
        >
            {items.map((item) => (
                <SidebarItem
                    key={item.id}
                    item={item}
                    collapsed={collapsed}
                />
            ))}
        </nav>
    );
};

export default SidebarNav;