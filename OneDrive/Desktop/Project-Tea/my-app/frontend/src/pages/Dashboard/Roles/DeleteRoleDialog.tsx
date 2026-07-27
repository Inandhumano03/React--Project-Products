import { AlertTriangle, Shield, X } from "lucide-react";

import type{
    DeleteRoleDialogProps,
} from "./roles.types";

const DeleteRoleDialog = ({
    open,
    role,
    onClose,
    onConfirm,
}: DeleteRoleDialogProps) => {

    if (!open || !role) return null;

    const hasAssignedUsers =
        role.userCount > 0;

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
                            Delete Role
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

                    {/* Role */}

                    <div className="flex items-start gap-4">

                        <div
                            className="
                                rounded-xl
                                bg-amber-500/10
                                p-3
                            "
                        >

                            <Shield
                                size={26}
                                className="text-amber-400"
                            />

                        </div>

                        <div>

                            <h3
                                className="
                                    text-lg
                                    font-semibold
                                    text-white
                                "
                            >
                                {role.name}
                            </h3>

                            <p className="mt-1 text-sm text-gray-400">
                                {role.description}
                            </p>

                        </div>

                    </div>

                    {/* Role Summary */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-4
                            space-y-3
                        "
                    >

                        <div className="flex justify-between">

                            <span className="text-gray-400">
                                Assigned Users
                            </span>

                            <span className="font-medium text-white">
                                {role.userCount}
                            </span>

                        </div>

                        <div className="flex justify-between">

                            <span className="text-gray-400">
                                Permissions
                            </span>

                            <span className="font-medium text-white">
                                {role.permissions.length}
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

                            Are you sure you want to permanently delete the role{" "}

                            <span className="font-semibold text-white">
                                {role.name}
                            </span>

                            ?

                        </p>

                        {hasAssignedUsers ? (

                            <p className="mt-3 text-sm text-red-400">

                                This role is currently assigned to{" "}

                                <span className="font-semibold">
                                    {role.userCount}
                                </span>{" "}

                                user{role.userCount > 1 ? "s" : ""}. Reassign
                                those users before deleting this role.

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
                        disabled={hasAssignedUsers}
                        className={`
                            rounded-lg
                            px-5
                            py-2
                            font-medium
                            transition
                            ${
                                hasAssignedUsers
                                    ? "cursor-not-allowed bg-gray-700 text-gray-400"
                                    : "bg-red-500 text-white hover:bg-red-600"
                            }
                        `}
                    >
                        Delete Role
                    </button>

                </div>

            </div>

        </div>

    );

};

export default DeleteRoleDialog;