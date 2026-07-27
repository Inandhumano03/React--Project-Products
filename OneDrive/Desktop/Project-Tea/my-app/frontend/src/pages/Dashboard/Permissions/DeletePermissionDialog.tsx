import { AlertTriangle, ShieldCheck, X } from "lucide-react";

import type{
    DeletePermissionDialogProps,
} from "./permissions.types";

import {
    getModuleStyle,
} from "./permissions.utils";

const DeletePermissionDialog = ({
    open,
    permission,
    onClose,
    onConfirm,
}: DeletePermissionDialogProps) => {

    if (!open || !permission) return null;

    const moduleStyle =
        getModuleStyle(permission.module);

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/60
                p-4
            "
        >

            <div
                className="
                    w-full
                    max-w-md
                    rounded-2xl
                    border
                    border-red-500/20
                    bg-[#171412]
                    shadow-2xl
                "
            >

                {/* Header */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-[#2B2622]
                        p-6
                    "
                >

                    <div className="flex items-center gap-3">

                        <div
                            className="
                                rounded-full
                                bg-red-500/10
                                p-2
                            "
                        >

                            <AlertTriangle
                                size={22}
                                className="text-red-400"
                            />

                        </div>

                        <h2
                            className="
                                text-xl
                                font-semibold
                                text-white
                            "
                        >
                            Delete Permission
                        </h2>

                    </div>

                    <button
                        onClick={onClose}
                        className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-[#24201D]
                        "
                    >

                        <X className="text-gray-400" />

                    </button>

                </div>

                {/* Body */}

                <div className="space-y-5 p-6">

                    {/* Permission */}

                    <div className="flex items-start gap-4">

                        <div
                            className="
                                rounded-xl
                                bg-amber-500/10
                                p-3
                            "
                        >

                            <ShieldCheck
                                size={26}
                                className="text-amber-400"
                            />

                        </div>

                        <div className="flex-1">

                            <h3
                                className="
                                    text-lg
                                    font-semibold
                                    text-white
                                "
                            >
                                {permission.name}
                            </h3>

                            <p className="mt-1 text-sm text-gray-400">
                                {permission.description}
                            </p>

                        </div>

                    </div>

                    {/* Details */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-4
                            space-y-4
                        "
                    >

                        <div className="flex justify-between">

                            <span className="text-gray-400">
                                Module
                            </span>

                            <span
                                className={`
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

                        </div>

                        <div className="flex justify-between">

                            <span className="text-gray-400">
                                Action
                            </span>

                            <span className="text-white font-medium">
                                {permission.action}
                            </span>

                        </div>

                        <div className="flex justify-between">

                            <span className="text-gray-400">
                                Assigned Roles
                            </span>

                            <span className="text-white font-medium">
                                {permission.roleCount}
                            </span>

                        </div>

                    </div>

                    {/* Warning */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-red-500/20
                            bg-red-500/5
                            p-4
                        "
                    >

                        <p className="text-sm text-gray-300">

                            Are you sure you want to permanently delete the permission{" "}

                            <span className="font-semibold text-white">
                                {permission.name}
                            </span>

                            ?

                        </p>

                        {permission.roleCount > 0 ? (

                            <p className="mt-3 text-sm text-red-400">

                                This permission is currently assigned to{" "}

                                <span className="font-semibold">
                                    {permission.roleCount}
                                </span>{" "}

                                role{permission.roleCount > 1 ? "s" : ""}.
                                Remove it from those roles before deleting it.

                            </p>

                        ) : (

                            <p className="mt-3 text-sm text-red-400">
                                This action cannot be undone.
                            </p>

                        )}

                    </div>

                </div>

                {/* Footer */}

                <div
                    className="
                        flex
                        justify-end
                        gap-3
                        border-t
                        border-[#2B2622]
                        p-6
                    "
                >

                    <button
                        onClick={onClose}
                        className="
                            rounded-lg
                            border
                            border-[#2B2622]
                            px-5
                            py-2
                            text-white
                            transition
                            hover:bg-[#24201D]
                        "
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={
                            permission.roleCount > 0
                        }
                        className={`
                            rounded-lg
                            px-5
                            py-2
                            font-medium
                            transition
                            ${
                                permission.roleCount > 0
                                    ? "cursor-not-allowed bg-gray-700 text-gray-400"
                                    : "bg-red-500 text-white hover:bg-red-600"
                            }
                        `}
                    >
                        Delete Permission
                    </button>

                </div>

            </div>

        </div>

    );

};

export default DeletePermissionDialog;