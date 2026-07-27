import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import type{ SidebarItemProps } from "./sidebar.types";

const SidebarItem = ({
    item,
    collapsed = false,
}: SidebarItemProps) => {
    const Icon = item.icon;

    return (
        <NavLink to={item.path}>
            {({ isActive }) => (
                <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                        group
                        relative
                        flex
                        items-center
                        gap-3
                        rounded-xl
                        px-4
                        py-3
                        transition-all
                        duration-300
                        ${
                            isActive
                                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                                : "text-gray-300 hover:bg-[#1C1815] hover:text-black"
                        }
                        ${
                            item.disabled
                                ? "pointer-events-none opacity-50"
                                : ""
                        }
                    `}
                >
                    {/* Icon */}

                    <Icon
                        size={20}
                        className="flex-shrink-0"
                    />

                    {/* Title */}

                    {!collapsed && (
                        <span className="flex-1 text-sm font-medium">
                            {item.title}
                        </span>
                    )}

                    {/* Badge */}

                    {!collapsed &&
                        item.badge !== undefined && (
                            <span
                                className="
                                    rounded-full
                                    bg-red-500
                                    px-2
                                    py-0.5
                                    text-xs
                                    font-semibold
                                    text-black
                                "
                            >
                                {item.badge}
                            </span>
                        )}

                    {/* Active Indicator */}

                    {isActive && (
                        <motion.div
                            layoutId="active-sidebar-item"
                            className="
                                absolute
                                left-0
                                top-2
                                bottom-2
                                w-1
                                rounded-r-full
                                bg-black
                            "
                        />
                    )}
                </motion.div>
            )}
        </NavLink>
    );
};

export default SidebarItem;