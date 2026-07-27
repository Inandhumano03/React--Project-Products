import RoleRow from "./RoleRow";

import type{
    RoleTableProps,
} from "./roles.types";

const RoleTable = ({
    roles,
    loading = false,
    onView,
    onEdit,
    onDelete,
}: RoleTableProps) => {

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
                Loading roles...
            </div>

        );

    }

    if (roles.length === 0) {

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
                    No Roles Found
                </h3>

                <p
                    className="
                        mt-2
                        text-sm
                        text-gray-400
                    "
                >
                    Create a new role to get started.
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
                            Role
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
                            Users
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
                            Permissions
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

                    {roles.map((role) => (

                        <RoleRow
                            key={role.id}
                            role={role}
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

export default RoleTable;
