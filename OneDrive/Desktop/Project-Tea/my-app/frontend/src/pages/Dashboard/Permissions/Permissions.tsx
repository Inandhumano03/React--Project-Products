import { useMemo, useState } from "react";
import {
    Plus,
    ShieldCheck,
    FolderOpen,
    Users,
    KeyRound,
} from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";
import SectionTitle from "../../../components/dashboard/SectionTitle";
import StatsCard from "../../../components/dashboard/StatsCard";

import PermissionTable from "./PermissionTable";
import PermissionDetailsDrawer from "./PermissionDetailsDrawer";
import PermissionFormModal from "./PermissionFormModal";
import DeletePermissionDialog from "./DeletePermissionDialog";

import type{
    Permission,
    PermissionFormData,
} from "./permissions.types";

import {
    PERMISSIONS,
} from "./permissions.utils";

const Permissions = () => {

    const [permissions, setPermissions] =
        useState<Permission[]>(PERMISSIONS);

    const [selectedPermission, setSelectedPermission] =
        useState<Permission | null>(null);

    const [formOpen, setFormOpen] =
        useState(false);

    const [drawerOpen, setDrawerOpen] =
        useState(false);

    const [deleteOpen, setDeleteOpen] =
        useState(false);

    /* -------------------------------------------------------------------------- */
    /*                                  Statistics                                */
    /* -------------------------------------------------------------------------- */

    const stats = useMemo(() => ({

        totalPermissions: permissions.length,

        modules: new Set(
            permissions.map(
                (permission) => permission.module
            )
        ).size,

        assignedRoles: permissions.reduce(
            (total, permission) =>
                total + permission.roleCount,
            0
        ),

        actions: new Set(
            permissions.map(
                (permission) => permission.action
            )
        ).size,

    }), [permissions]);

    /* -------------------------------------------------------------------------- */
    /*                                  Handlers                                  */
    /* -------------------------------------------------------------------------- */

    const handleAdd = () => {

        setSelectedPermission(null);

        setFormOpen(true);

    };

    const handleView = (
        permission: Permission
    ) => {

        setSelectedPermission(permission);

        setDrawerOpen(true);

    };

    const handleEdit = (
        permission: Permission
    ) => {

        setSelectedPermission(permission);

        setFormOpen(true);

    };

    const handleDelete = (
        permission: Permission
    ) => {

        setSelectedPermission(permission);

        setDeleteOpen(true);

    };

    const handleSubmit = (
        data: PermissionFormData
    ) => {

        if (selectedPermission) {

            setPermissions((previous) =>
                previous.map((permission) =>
                    permission.id === selectedPermission.id
                        ? {
                              ...permission,
                              name: data.name,
                              description: data.description,
                              module: data.module,
                              action: data.action,
                              updatedAt: new Date()
                                  .toISOString()
                                  .split("T")[0],
                          }
                        : permission
                )
            );

        } else {

            const newPermission: Permission = {

                id: Date.now(),

                name: data.name,

                description: data.description,

                module: data.module,

                action: data.action,

                roleCount: 0,

                createdAt: new Date()
                    .toISOString()
                    .split("T")[0],

                updatedAt: new Date()
                    .toISOString()
                    .split("T")[0],

            };

            setPermissions((previous) => [
                ...previous,
                newPermission,
            ]);

        }

        setFormOpen(false);

        setSelectedPermission(null);

    };

    const handleConfirmDelete = () => {

        if (!selectedPermission) return;

        setPermissions((previous) =>
            previous.filter(
                (permission) =>
                    permission.id !== selectedPermission.id
            )
        );

        setDeleteOpen(false);

        setSelectedPermission(null);

    };

    return (

        <div className="space-y-8">

            <SectionTitle
                title="Permissions"
                subtitle="Manage system permissions."
            />

            {/* Stats */}

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

                <StatsCard
                    title="Permissions"
                    value={stats.totalPermissions}
                    icon={<ShieldCheck size={22} />}
                />

                <StatsCard
                    title="Modules"
                    value={stats.modules}
                    icon={<FolderOpen size={22} />}
                />

                <StatsCard
                    title="Assigned Roles"
                    value={stats.assignedRoles}
                    icon={<Users size={22} />}
                />

                <StatsCard
                    title="Actions"
                    value={stats.actions}
                    icon={<KeyRound size={22} />}
                />

            </div>

            {/* Table */}

            <DashboardCard
                title="Permissions"
                subtitle="Manage application permissions"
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

                        Add Permission

                    </button>

                }
            >

                <PermissionTable
                    permissions={permissions}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </DashboardCard>

            {/* Form */}

            <PermissionFormModal
                open={formOpen}
                permission={selectedPermission}
                onClose={() => {

                    setFormOpen(false);

                    setSelectedPermission(null);

                }}
                onSubmit={handleSubmit}
            />

            {/* Drawer */}

            <PermissionDetailsDrawer
                open={drawerOpen}
                permission={selectedPermission}
                onClose={() => {

                    setDrawerOpen(false);

                    setSelectedPermission(null);

                }}
            />

            {/* Delete */}

            <DeletePermissionDialog
                open={deleteOpen}
                permission={selectedPermission}
                onClose={() => {

                    setDeleteOpen(false);

                    setSelectedPermission(null);

                }}
                onConfirm={handleConfirmDelete}
            />

        </div>

    );

};

export default Permissions;