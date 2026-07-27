import { useEffect, useState } from "react";
import { X } from "lucide-react";

import {
    PERMISSIONS,
    groupPermissions,
    MODULE_STYLES,
} from "./roles.utils";

import type{
    Permission,
    RoleFormData,
    RoleFormModalProps,
} from "./roles.types";

const RoleFormModal = ({
    open,
    role,
    onClose,
    onSubmit,
}: RoleFormModalProps) => {

    const [formData, setFormData] =
        useState<RoleFormData>({
            name: "",
            description: "",
            permissions: [],
        });

    useEffect(() => {

        if (role) {

            setFormData({
                name: role.name,
                description: role.description,
                permissions: role.permissions,
            });

        } else {

            setFormData({
                name: "",
                description: "",
                permissions: [],
            });

        }

    }, [role, open]);

    if (!open) return null;

    const groupedPermissions =
        groupPermissions(PERMISSIONS);

    const togglePermission = (
        permission: Permission
    ) => {

        const exists =
            formData.permissions.some(
                (p) => p.id === permission.id
            );

        if (exists) {

            setFormData({
                ...formData,
                permissions:
                    formData.permissions.filter(
                        (p) =>
                            p.id !== permission.id
                    ),
            });

        } else {

            setFormData({
                ...formData,
                permissions: [
                    ...formData.permissions,
                    permission,
                ],
            });

        }

    };

    const toggleModule = (
        permissions: Permission[]
    ) => {

        const everySelected =
            permissions.every((permission) =>
                formData.permissions.some(
                    (p) =>
                        p.id === permission.id
                )
            );

        if (everySelected) {

            setFormData({
                ...formData,
                permissions:
                    formData.permissions.filter(
                        (selected) =>
                            !permissions.some(
                                (permission) =>
                                    permission.id ===
                                    selected.id
                            )
                    ),
            });

        } else {

            const merged = [
                ...formData.permissions,
            ];

            permissions.forEach(
                (permission) => {

                    if (
                        !merged.some(
                            (selected) =>
                                selected.id ===
                                permission.id
                        )
                    ) {

                        merged.push(permission);

                    }

                }
            );

            setFormData({
                ...formData,
                permissions: merged,
            });

        }

    };

    const handleSubmit = () => {

        if (!formData.name.trim())
            return;

        onSubmit(formData);

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

            <div className="w-full max-w-3xl rounded-2xl border border-[#2B2622] bg-[#171412]">

                {/* Header */}

                <div className="flex items-center justify-between border-b border-[#2B2622] p-6">

                    <h2 className="text-xl font-semibold text-white">

                        {role
                            ? "Edit Role"
                            : "Create Role"}

                    </h2>

                    <button
                        onClick={onClose}
                    >
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Body */}

                <div className="space-y-6 p-6 max-h-[70vh] overflow-y-auto">

                    {/* Name */}

                    <div>

                        <label className="mb-2 block text-sm text-gray-400">

                            Role Name

                        </label>

                        <input
                            value={
                                formData.name
                            }
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    name: e.target
                                        .value,
                                })
                            }
                            className="w-full rounded-lg border border-[#2B2622] bg-[#1B1715] px-4 py-3 text-white outline-none focus:border-amber-500"
                        />

                    </div>

                    {/* Description */}

                    <div>

                        <label className="mb-2 block text-sm text-gray-400">

                            Description

                        </label>

                        <textarea
                            rows={3}
                            value={
                                formData.description
                            }
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    description:
                                        e.target
                                            .value,
                                })
                            }
                            className="w-full rounded-lg border border-[#2B2622] bg-[#1B1715] px-4 py-3 text-white outline-none focus:border-amber-500"
                        />

                    </div>

                    {/* Permissions */}

                    <div>

                        <h3 className="mb-4 text-lg font-semibold text-white">

                            Permissions

                        </h3>

                        <div className="space-y-6">

                            {Object.entries(
                                groupedPermissions
                            ).map(
                                ([
                                    module,
                                    permissions,
                                ]) => {

                                    const style =
                                        MODULE_STYLES[
                                            module
                                        ];

                                    const allSelected =
                                        permissions.every(
                                            (
                                                permission
                                            ) =>
                                                formData.permissions.some(
                                                    (
                                                        selected
                                                    ) =>
                                                        selected.id ===
                                                        permission.id
                                                )
                                        );

                                    return (

                                        <div
                                            key={
                                                module
                                            }
                                            className="rounded-xl border border-[#2B2622] bg-[#1B1715] p-5"
                                        >

                                            <div className="mb-4 flex items-center justify-between">

                                                <span
                                                    className={`rounded-full px-3 py-1 text-sm font-medium ${style.bg} ${style.text}`}
                                                >

                                                    {
                                                        module
                                                    }

                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        toggleModule(
                                                            permissions
                                                        )
                                                    }
                                                    className="text-sm text-amber-400 hover:text-amber-300"
                                                >

                                                    {allSelected
                                                        ? "Clear"
                                                        : "Select All"}

                                                </button>

                                            </div>

                                            <div className="space-y-3">

                                                {permissions.map(
                                                    (
                                                        permission
                                                    ) => (

                                                        <label
                                                            key={
                                                                permission.id
                                                            }
                                                            className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#2B2622] p-3 hover:bg-[#211D1A]"
                                                        >

                                                            <input
                                                                type="checkbox"
                                                                checked={formData.permissions.some(
                                                                    (
                                                                        selected
                                                                    ) =>
                                                                        selected.id ===
                                                                        permission.id
                                                                )}
                                                                onChange={() =>
                                                                    togglePermission(
                                                                        permission
                                                                    )
                                                                }
                                                                className="mt-1 accent-amber-500"
                                                            />

                                                            <div>

                                                                <p className="font-medium text-white">

                                                                    {
                                                                        permission.name
                                                                    }

                                                                </p>

                                                                <p className="text-sm text-gray-400">

                                                                    {
                                                                        permission.description
                                                                    }

                                                                </p>

                                                            </div>

                                                        </label>

                                                    )
                                                )}

                                            </div>

                                        </div>

                                    );

                                }
                            )}

                        </div>

                    </div>

                </div>

                {/* Footer */}

                <div className="flex justify-end gap-3 border-t border-[#2B2622] p-6">

                    <button
                        onClick={onClose}
                        className="rounded-lg border border-[#2B2622] px-5 py-2 text-white hover:bg-[#24201D]"
                    >

                        Cancel

                    </button>

                    <button
                        onClick={
                            handleSubmit
                        }
                        className="rounded-lg bg-amber-500 px-5 py-2 font-medium text-black hover:bg-amber-400"
                    >

                        {role
                            ? "Update Role"
                            : "Create Role"}

                    </button>

                </div>

            </div>

        </div>

    );

};

export default RoleFormModal;