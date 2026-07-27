import { motion } from "framer-motion";
import {
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import type{
    RoleRowProps,
} from "./roles.types";

import {
    getPermissionCount,
} from "./roles.utils";

const RoleRow = ({
    role,
    onView,
    onEdit,
    onDelete,
}: RoleRowProps) => {

    return (

        <motion.tr
            initial={{
                opacity: 0,
                y: 8,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.2,
            }}
            className="
                border-b
                border-[#2B2622]
                transition-colors
                hover:bg-[#1F1A17]
            "
        >

            {/* Role Name */}

            <td className="px-6 py-4">

                <div>

                    <h3
                        className="
                            font-medium
                            text-white
                        "
                    >
                        {role.name}
                    </h3>

                    <p
                        className="
                            mt-1
                            text-sm
                            text-gray-400
                        "
                    >
                        {role.description}
                    </p>

                </div>

            </td>

            {/* Users */}

            <td
                className="
                    px-6
                    py-4
                    text-center
                    text-gray-300
                "
            >
                {role.userCount}
            </td>

            {/* Permissions */}

            <td
                className="
                    px-6
                    py-4
                    text-center
                "
            >

                <span
                    className="
                        inline-flex
                        rounded-full
                        bg-amber-500/10
                        px-3
                        py-1
                        text-sm
                        font-medium
                        text-amber-400
                    "
                >
                    {getPermissionCount(role)}
                </span>

            </td>

            {/* Updated */}

            <td
                className="
                    px-6
                    py-4
                    text-gray-300
                "
            >
                {role.updatedAt}
            </td>

            {/* Actions */}

            <td
                className="
                    px-6
                    py-4
                "
            >

                <div
                    className="
                        flex
                        items-center
                        justify-center
                        gap-2
                    "
                >

                    <button
                        onClick={() =>
                            onView(role)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-blue-400
                            transition
                            hover:bg-blue-500/10
                        "
                        title="View Permissions"
                    >
                        <Eye size={18} />
                    </button>

                    <button
                        onClick={() =>
                            onEdit(role)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-amber-400
                            transition
                            hover:bg-amber-500/10
                        "
                        title="Edit Role"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        onClick={() =>
                            onDelete(role)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-red-400
                            transition
                            hover:bg-red-500/10
                        "
                        title="Delete Role"
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </td>

        </motion.tr>

    );

};

export default RoleRow;