import { AlertTriangle, X } from "lucide-react";

import type{
    DeleteUserDialogProps,
} from "./users.types";

import {
    getFullName,
} from "./users.utils";

const DeleteUserDialog = ({
    open,
    user,
    onClose,
    onConfirm,
}: DeleteUserDialogProps) => {

    if (!open || !user) return null;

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
                            Delete User
                        </h2>

                    </div>

                    <button
                        onClick={onClose}
                    >
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Body */}

                <div className="space-y-5 p-6">

                    <div className="flex items-center gap-4">

                        <img
                            src={user.avatar}
                            alt={getFullName(user)}
                            className="
                                h-16
                                w-16
                                rounded-full
                                object-cover
                            "
                        />

                        <div>

                            <h3
                                className="
                                    font-semibold
                                    text-white
                                "
                            >
                                {getFullName(user)}
                            </h3>

                            <p className="text-sm text-gray-400">
                                {user.email}
                            </p>

                        </div>

                    </div>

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

                            Are you sure you want to permanently
                            delete{" "}

                            <span className="font-semibold text-white">
                                {getFullName(user)}
                            </span>

                            ?

                        </p>

                        <p className="mt-2 text-xs text-red-400">

                            This action cannot be undone.

                        </p>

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
                        className="
                            rounded-lg
                            bg-red-500
                            px-5
                            py-2
                            font-medium
                            text-white
                            transition
                            hover:bg-red-600
                        "
                    >
                        Delete User
                    </button>

                </div>

            </div>

        </div>

    );

};

export default DeleteUserDialog;