import { motion } from "framer-motion";
import {
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import type{
    UserRowProps,
} from "./users.types";

import {
    ROLE_STYLES,
    USER_STATUS_STYLES,
    getFullName,
} from "./users.utils";

const UserRow = ({
    user,
    onView,
    onEdit,
    onDelete,
}: UserRowProps) => {

    const roleStyle =
        ROLE_STYLES[user.role];

    const statusStyle =
        USER_STATUS_STYLES[user.status];

    return (

        <motion.tr
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{
                backgroundColor:
                    "rgba(255,255,255,0.02)",
            }}
            className="border-b border-[#2B2622]"
        >

            {/* User */}

            <td className="px-6 py-4">

                <div className="flex items-center gap-4">

                    <img
                        src={user.avatar}
                        alt={getFullName(user)}
                        className="
                            h-12
                            w-12
                            rounded-full
                            object-cover
                        "
                    />

                    <div>

                        <h3 className="font-medium text-white">
                            {getFullName(user)}
                        </h3>

                        <p className="text-sm text-gray-400">
                            {user.email}
                        </p>

                    </div>

                </div>

            </td>

            {/* Phone */}

            <td className="px-6 py-4 text-gray-300">
                {user.phone}
            </td>

            {/* Role */}

            <td className="px-6 py-4">

                <span
                    className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${roleStyle.bg}
                        ${roleStyle.text}
                    `}
                >
                    {user.role}
                </span>

            </td>

            {/* Status */}

            <td className="px-6 py-4">

                <span
                    className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${statusStyle.bg}
                        ${statusStyle.text}
                    `}
                >
                    {user.status}
                </span>

            </td>

            {/* Joined */}

            <td className="px-6 py-4 text-gray-300">
                {user.joinedDate}
            </td>

            {/* Last Login */}

            <td className="px-6 py-4 text-gray-300">
                {user.lastLogin}
            </td>

            {/* Actions */}

            <td className="px-6 py-4">

                <div className="flex justify-center gap-2">

                    <button
                        onClick={() =>
                            onView(user)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-blue-400
                            transition-colors
                            hover:bg-blue-500/10
                        "
                    >
                        <Eye size={18} />
                    </button>

                    <button
                        onClick={() =>
                            onEdit(user)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-amber-400
                            transition-colors
                            hover:bg-amber-500/10
                        "
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        onClick={() =>
                            onDelete(user)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-red-400
                            transition-colors
                            hover:bg-red-500/10
                        "
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </td>

        </motion.tr>

    );

};

export default UserRow;