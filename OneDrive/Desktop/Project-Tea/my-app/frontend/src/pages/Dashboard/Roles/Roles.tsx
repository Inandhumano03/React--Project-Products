import { useMemo, useState } from "react";
import {
    Plus,
    Shield,
    Users,
    KeyRound,
    UserCheck,
} from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";
import SectionTitle from "../../../components/dashboard/SectionTitle";
import StatsCard from "../../../components/dashboard/StatsCard";

import RoleTable from "./RoleTable";
import RoleFormModal from "./RoleFormModal";
import RolePermissionsDrawer from "./RolePermissionsDrawer";
import DeleteRoleDialog from "./DeleteRoleDialog";

import type{
    Role,
    RoleFormData,
} from "./roles.types";

import {
    ROLES,
} from "./roles.utils";

const Roles = () => {

    const [roles, setRoles] =
        useState<Role[]>(ROLES);

    const [selectedRole, setSelectedRole] =
        useState<Role | null>(null);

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

            totalRoles: roles.length,

            totalUsers: roles.reduce(
                (total, role) =>
                    total + role.userCount,
                0
            ),

            totalPermissions: roles.reduce(
                (total, role) =>
                    total + role.permissions.length,
                0
            ),

            adminRoles: roles.filter(
                (role) =>
                    role.name === "Admin"
            ).length,

        };

    }, [roles]);

    /* -------------------------------------------------------------------------- */
    /*                                  Handlers                                  */
    /* -------------------------------------------------------------------------- */

    const handleAdd = () => {

        setSelectedRole(null);

        setFormOpen(true);

    };

    const handleView = (
        role: Role
    ) => {

        setSelectedRole(role);

        setDrawerOpen(true);

    };

    const handleEdit = (
        role: Role
    ) => {

        setSelectedRole(role);

        setFormOpen(true);

    };

    const handleDelete = (
        role: Role
    ) => {

        setSelectedRole(role);

        setDeleteOpen(true);

    };

    const handleSubmit = (
        data: RoleFormData
    ) => {

        if (selectedRole) {

            setRoles((previous) =>
                previous.map((role) =>
                    role.id === selectedRole.id
                        ? {
                              ...role,
                              name: data.name,
                              description:
                                  data.description,
                              permissions:
                                  data.permissions,
                              updatedAt:
                                  new Date()
                                      .toISOString()
                                      .split("T")[0],
                          }
                        : role
                )
            );

        } else {

            const newRole: Role = {

                id: Date.now(),

                name: data.name,

                description:
                    data.description,

                permissions:
                    data.permissions,

                userCount: 0,

                createdAt:
                    new Date()
                        .toISOString()
                        .split("T")[0],

                updatedAt:
                    new Date()
                        .toISOString()
                        .split("T")[0],

            };

            setRoles((previous) => [
                ...previous,
                newRole,
            ]);

        }

        setFormOpen(false);

        setSelectedRole(null);

    };

    const handleConfirmDelete = () => {

        if (!selectedRole) return;

        setRoles((previous) =>
            previous.filter(
                (role) =>
                    role.id !==
                    selectedRole.id
            )
        );

        setDeleteOpen(false);

        setSelectedRole(null);

    };

    return (

        <div className="space-y-8">

            <SectionTitle
                title="Roles"
                subtitle="Manage system roles and permissions."
            />

            {/* Stats */}

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

                <StatsCard
                    title="Total Roles"
                    value={stats.totalRoles}
                    icon={<Shield size={22} />}
                />

                <StatsCard
                    title="Assigned Users"
                    value={stats.totalUsers}
                    icon={<Users size={22} />}
                />

                <StatsCard
                    title="Permissions"
                    value={stats.totalPermissions}
                    icon={<KeyRound size={22} />}
                />

                <StatsCard
                    title="Admin Roles"
                    value={stats.adminRoles}
                    icon={<UserCheck size={22} />}
                />

            </div>

            {/* Table */}

            <DashboardCard
                title="Roles"
                subtitle="Manage user roles and permissions"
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

                        Add Role

                    </button>

                }
            >

                <RoleTable
                    roles={roles}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </DashboardCard>

            {/* Create / Edit */}

            <RoleFormModal
                open={formOpen}
                role={selectedRole}
                onClose={() => {

                    setFormOpen(false);

                    setSelectedRole(null);

                }}
                onSubmit={handleSubmit}
            />

            {/* Permissions */}

            <RolePermissionsDrawer
                open={drawerOpen}
                role={selectedRole}
                onClose={() => {

                    setDrawerOpen(false);

                    setSelectedRole(null);

                }}
            />

            {/* Delete */}

            <DeleteRoleDialog
                open={deleteOpen}
                role={selectedRole}
                onClose={() => {

                    setDeleteOpen(false);

                    setSelectedRole(null);

                }}
                onConfirm={
                    handleConfirmDelete
                }
            />

        </div>

    );

};

export default Roles;