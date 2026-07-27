import { useMemo, useState } from "react";
import {
    ShieldCheck,
    Users as UsersIcon,
    UserCheck,
    UserX,
    Plus,
} from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";
import SectionTitle from "../../../components/dashboard/SectionTitle";
import StatsCard from "../../../components/dashboard/StatsCard";

import UserTable from "./UserTable";
import UserFormModal from "./UserFormModal";
import UserDetailsDrawer from "./UserDetailsDrawer";
import DeleteUserDialog from "./DeleteUserDialog";

import type{ User } from "./users.types";
import { USERS } from "./users.utils";

const Users = () => {

    const [users, setUsers] =
        useState<User[]>(USERS);

    const [selectedUser, setSelectedUser] =
        useState<User | null>(null);

    const [formOpen, setFormOpen] =
        useState(false);

    const [drawerOpen, setDrawerOpen] =
        useState(false);

    const [deleteOpen, setDeleteOpen] =
        useState(false);

    /* -------------------------------------------------------------------------- */
    /*                                  Statistics                                */
    /* -------------------------------------------------------------------------- */

    const stats = useMemo(() => {

        return {

            total: users.length,

            active: users.filter(
                (user) =>
                    user.status === "Active"
            ).length,

            admins: users.filter(
                (user) =>
                    user.role === "Admin"
            ).length,

            suspended: users.filter(
                (user) =>
                    user.status === "Suspended"
            ).length,

        };

    }, [users]);

    /* -------------------------------------------------------------------------- */
    /*                                  Handlers                                  */
    /* -------------------------------------------------------------------------- */

    const handleAdd = () => {

        setSelectedUser(null);

        setFormOpen(true);

    };

    const handleView = (
        user: User
    ) => {

        setSelectedUser(user);

        setDrawerOpen(true);

    };

    const handleEdit = (
        user: User
    ) => {

        setSelectedUser(user);

        setFormOpen(true);

    };

    const handleDelete = (
        user: User
    ) => {

        setSelectedUser(user);

        setDeleteOpen(true);

    };

    const handleSubmit = (
        data: User
    ) => {

        if (selectedUser) {

            setUsers((previous) =>
                previous.map((user) =>
                    user.id === selectedUser.id
                        ? data
                        : user
                )
            );

        } else {

            setUsers((previous) => [

                ...previous,

                {
                    ...data,
                    id: Date.now(),
                },

            ]);

        }

        setFormOpen(false);

        setSelectedUser(null);

    };

    const handleConfirmDelete = () => {

        if (!selectedUser) return;

        setUsers((previous) =>
            previous.filter(
                (user) =>
                    user.id !==
                    selectedUser.id
            )
        );

        setDeleteOpen(false);

        setSelectedUser(null);

    };

    return (

        <div className="space-y-8">

            <SectionTitle
                title="Users"
                subtitle="Manage users and permissions."
            />

            {/* Stats */}

            <div
                className="
                    grid
                    gap-6
                    sm:grid-cols-2
                    xl:grid-cols-4
                "
            >

                <StatsCard
                    title="Total Users"
                    value={stats.total}
                    icon={
                        <UsersIcon size={22} />
                    }
                />

                <StatsCard
                    title="Active Users"
                    value={stats.active}
                    icon={
                        <UserCheck size={22} />
                    }
                />

                <StatsCard
                    title="Administrators"
                    value={stats.admins}
                    icon={
                        <ShieldCheck
                            size={22}
                        />
                    }
                />

                <StatsCard
                    title="Suspended"
                    value={stats.suspended}
                    icon={
                        <UserX size={22} />
                    }
                />

            </div>

            {/* Table */}

            <DashboardCard
                title="Users"
                subtitle="Manage system users"
                action={

                    <button
                        onClick={handleAdd}
                        className="
                            flex
                            items-center
                            gap-2
                            rounded-lg
                            bg-amber-500
                            px-4
                            py-2
                            font-medium
                            text-black
                            transition
                            hover:bg-amber-400
                        "
                    >

                        <Plus size={18} />

                        Add User

                    </button>

                }
            >

                <UserTable
                    users={users}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </DashboardCard>

            {/* Form */}

            <UserFormModal
                open={formOpen}
                user={selectedUser}
                onClose={() => {

                    setFormOpen(false);

                    setSelectedUser(null);

                }}
                onSubmit={handleSubmit}
            />

            {/* Details */}

            <UserDetailsDrawer
                open={drawerOpen}
                user={selectedUser}
                onClose={() => {

                    setDrawerOpen(false);

                    setSelectedUser(null);

                }}
            />

            {/* Delete */}

            <DeleteUserDialog
                open={deleteOpen}
                user={selectedUser}
                onClose={() => {

                    setDeleteOpen(false);

                    setSelectedUser(null);

                }}
                onConfirm={
                    handleConfirmDelete
                }
            />

        </div>

    );

};

export default Users;