import { X } from "lucide-react";

import type{
    UserDetailsDrawerProps,
} from "./users.types";

import {
    ROLE_STYLES,
    USER_STATUS_STYLES,
    getFullName,
} from "./users.utils";

const UserDetailsDrawer = ({
    open,
    user,
    onClose,
}: UserDetailsDrawerProps) => {

    if (!open || !user) return null;

    const roleStyle =
        ROLE_STYLES[user.role];

    const statusStyle =
        USER_STATUS_STYLES[user.status];

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                bg-black/60
            "
        >

            <div
                className="
                    absolute
                    right-0
                    top-0
                    h-full
                    w-full
                    max-w-md
                    overflow-y-auto
                    border-l
                    border-[#2B2622]
                    bg-[#171412]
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

                    <h2
                        className="
                            text-xl
                            font-semibold
                            text-white
                        "
                    >
                        User Details
                    </h2>

                    <button onClick={onClose}>
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Profile */}

                <div className="p-6">

                    <div className="flex items-center gap-4">

                        <img
                            src={user.avatar}
                            alt={getFullName(user)}
                            className="
                                h-20
                                w-20
                                rounded-full
                                object-cover
                            "
                        />

                        <div>

                            <h3
                                className="
                                    text-xl
                                    font-semibold
                                    text-white
                                "
                            >
                                {getFullName(user)}
                            </h3>

                            <p className="text-gray-400">
                                {user.email}
                            </p>

                        </div>

                    </div>

                </div>

                {/* Information */}

                <div className="space-y-6 px-6 pb-6">

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <p className="text-sm text-gray-500">
                                Phone
                            </p>

                            <p className="mt-1 text-white">
                                {user.phone}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Joined
                            </p>

                            <p className="mt-1 text-white">
                                {user.joinedDate}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Last Login
                            </p>

                            <p className="mt-1 text-white">
                                {user.lastLogin}
                            </p>

                        </div>

                    </div>

                    {/* Role */}

                    <div>

                        <p className="mb-2 text-sm text-gray-500">
                            Role
                        </p>

                        <span
                            className={`
                                rounded-full
                                px-3
                                py-1
                                text-xs
                                font-medium
                                ${roleStyle.bg}
                                ${roleStyle.text}
                            `}
                        >
                            {user.role}
                        </span>

                    </div>

                    {/* Status */}

                    <div>

                        <p className="mb-2 text-sm text-gray-500">
                            Status
                        </p>

                        <span
                            className={`
                                rounded-full
                                px-3
                                py-1
                                text-xs
                                font-medium
                                ${statusStyle.bg}
                                ${statusStyle.text}
                            `}
                        >
                            {user.status}
                        </span>

                    </div>

                    {/* Summary */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-4
                        "
                    >

                        <h4
                            className="
                                mb-3
                                font-medium
                                text-white
                            "
                        >
                            Account Summary
                        </h4>

                        <div className="space-y-3">

                            <div className="flex justify-between">

                                <span className="text-gray-400">
                                    Full Name
                                </span>

                                <span className="text-white">
                                    {getFullName(user)}
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">
                                    Email
                                </span>

                                <span className="text-white">
                                    {user.email}
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">
                                    Role
                                </span>

                                <span className="text-white">
                                    {user.role}
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">
                                    Status
                                </span>

                                <span className="text-white">
                                    {user.status}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default UserDetailsDrawer;