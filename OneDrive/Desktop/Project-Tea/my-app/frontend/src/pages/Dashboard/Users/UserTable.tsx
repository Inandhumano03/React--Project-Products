import UserRow from "./UserRow";

import type{
    UserTableProps,
} from "./users.types";

const UserTable = ({
    users,
    loading = false,
    onView,
    onEdit,
    onDelete,
}: UserTableProps) => {

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-400">
                Loading users...
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="py-20 text-center">

                <h3 className="text-xl font-semibold text-white">
                    No Users Found
                </h3>

                <p className="mt-2 text-gray-400">
                    There are currently no users available.
                </p>

            </div>
        );
    }

    return (

        <div
            className="
                overflow-x-auto
                rounded-2xl
                border
                border-[#2B2622]
            "
        >

            <table className="min-w-full">

                <thead className="bg-[#1B1715]">

                    <tr>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            User
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Phone
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Role
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Status
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Joined
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-left
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Last Login
                        </th>

                        <th
                            className="
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-gray-400
                            "
                        >
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {users.map((user) => (

                        <UserRow
                            key={user.id}
                            user={user}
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

export default UserTable;