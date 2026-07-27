import { motion } from "framer-motion";
import {
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import type{
    PermissionRowProps,
} from "./permissions.types";

import {
    getModuleStyle,
} from "./permissions.utils";

const PermissionRow = ({
    permission,
    onView,
    onEdit,
    onDelete,
}: PermissionRowProps) => {

    const moduleStyle =
        getModuleStyle(permission.module);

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

            {/* Permission */}

            <td className="px-6 py-4">

                <div>

                    <h3
                        className="
                            font-medium
                            text-white
                        "
                    >
                        {permission.name}
                    </h3>

                    <p
                        className="
                            mt-1
                            text-sm
                            text-gray-400
                        "
                    >
                        {permission.description}
                    </p>

                </div>

            </td>

            {/* Module */}

            <td className="px-6 py-4">

                <span
                    className={`
                        inline-flex
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${moduleStyle.bg}
                        ${moduleStyle.text}
                    `}
                >
                    {permission.module}
                </span>

            </td>

            {/* Action */}

            <td
                className="
                    px-6
                    py-4
                    text-center
                    text-gray-300
                "
            >
                {permission.action}
            </td>

            {/* Roles */}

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
                    {permission.roleCount}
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
                {permission.updatedAt}
            </td>

            {/* Actions */}

            <td className="px-6 py-4">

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
                            onView(permission)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-blue-400
                            transition
                            hover:bg-blue-500/10
                        "
                        title="View Permission"
                    >

                        <Eye size={18} />

                    </button>

                    <button
                        onClick={() =>
                            onEdit(permission)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-amber-400
                            transition
                            hover:bg-amber-500/10
                        "
                        title="Edit Permission"
                    >

                        <Pencil size={18} />

                    </button>

                    <button
                        onClick={() =>
                            onDelete(permission)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-red-400
                            transition
                            hover:bg-red-500/10
                        "
                        title="Delete Permission"
                    >

                        <Trash2 size={18} />

                    </button>

                </div>

            </td>

        </motion.tr>

    );

};

export default PermissionRow;