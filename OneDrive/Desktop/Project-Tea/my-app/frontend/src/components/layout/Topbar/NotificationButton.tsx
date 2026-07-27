import { Bell } from "lucide-react";
import type{ NotificationButtonProps } from "./topbar.types";

const NotificationButton = ({
    notifications,
}: NotificationButtonProps) => {
    const unread = notifications.filter(
        (item) => !item.read
    ).length;

    return (
        <button
            className="
                relative
                rounded-xl
                border
                border-[#2B2622]
                bg-[#171412]
                p-3
                text-gray-300
                transition
                hover:text-black
            "
        >
            <Bell size={20} />

            {unread > 0 && (
                <span
                    className="
                        absolute
                        -right-1
                        -top-1
                        flex
                        h-5
                        w-5
                        items-center
                        justify-center
                        rounded-full
                        bg-red-500
                        text-[10px]
                        font-semibold
                        text-black
                    "
                >
                    {unread}
                </span>
            )}
        </button>
    );
};

export default NotificationButton;