import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

import type{ SidebarFooterProps } from "./sidebar.types";

const SidebarFooter = ({
    footerItems,
    collapsed = false,
}: SidebarFooterProps) => {
    return (
        <div
            className="
                border-t
                border-[#2B2622]
                px-4
                py-4
                space-y-2
            "
        >
            {footerItems.map((item) => {
                const Icon = item.icon;

                // Logout or custom action
                if (item.onClick) {
                    return (
                        <motion.button
                            key={item.id}
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={item.onClick}
                            className="
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-xl
                                px-4
                                py-3
                                text-gray-300
                                transition-all
                                duration-300
                                hover:bg-[#1C1815]
                                hover:text-red-400
                            "
                        >
                            <Icon
                                size={20}
                                className="flex-shrink-0"
                            />

                            {!collapsed && (
                                <span className="text-sm font-medium">
                                    {item.title}
                                </span>
                            )}
                        </motion.button>
                    );
                }

                // Navigation item (Settings)
                return (
                    <NavLink
                        key={item.id}
                        to={item.path ?? "#"}
                    >
                        {({ isActive }) => (
                            <motion.div
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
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
                                `}
                            >
                                <Icon
                                    size={20}
                                    className="flex-shrink-0"
                                />

                                {!collapsed && (
                                    <span className="text-sm font-medium">
                                        {item.title}
                                    </span>
                                )}
                            </motion.div>
                        )}
                    </NavLink>
                );
            })}
        </div>
    );
};

export default SidebarFooter;
