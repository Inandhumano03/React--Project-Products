import PermissionRow from "./PermissionRow";

import type{
    PermissionTableProps,
} from "./permissions.types";

const PermissionTable = ({
    permissions,
    loading = false,
    onView,
    onEdit,
    onDelete,
}: PermissionTableProps) => {

    if (loading) {

        return (

            <div
                className="
                    flex
                    h-64
                    items-center
                    justify-center
                    text-gray-400
                "
            >
                Loading permissions...
            </div>

        );

    }

    if (permissions.length === 0) {

        return (

            <div
                className="
                    flex
                    h-64
                    flex-col
                    items-center
                    justify-center
                    text-center
                "
            >

                <h3
                    className="
                        text-lg
                        font-semibold
                        text-white
                    "
                >
                    No Permissions Found
                </h3>

                <p
                    className="
                        mt-2
                        text-sm
                        text-gray-400
                    "
                >
                    Create a permission to get started.
                </p>

            </div>

        );

    }

    return (

        <div
            className="
                overflow-x-auto
            "
        >

            <table
                className="
                    min-w-full
                    border-collapse
                "
            >

                <thead>

                    <tr
                        className="
                            border-b
                            border-[#2B2622]
                            bg-[#1B1715]
                        "
                    >

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Permission
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Module
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Action
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Assigned Roles
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Last Updated
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-300
                            "
                        >
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {permissions.map((permission) => (

                        <PermissionRow
                            key={permission.id}
                            permission={permission}
                            onView={onView}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default PermissionTable;