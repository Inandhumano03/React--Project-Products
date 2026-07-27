import {
    X,
    ShieldCheck,
    FolderOpen,
    Users,
    CalendarDays,
} from "lucide-react";

import type{
    PermissionDetailsDrawerProps,
} from "./permissions.types";

import {
    getModuleStyle,
} from "./permissions.utils";

const PermissionDetailsDrawer = ({
    open,
    permission,
    onClose,
}: PermissionDetailsDrawerProps) => {

    if (!open || !permission) return null;

    const moduleStyle =
        getModuleStyle(permission.module);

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
                    max-w-lg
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

                    <div>

                        <h2
                            className="
                                text-2xl
                                font-semibold
                                text-white
                            "
                        >
                            {permission.name}
                        </h2>

                        <p className="mt-1 text-sm text-gray-400">
                            Permission Details
                        </p>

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

                <div className="space-y-6 p-6">

                    {/* Description */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-5
                        "
                    >

                        <h3
                            className="
                                mb-2
                                text-sm
                                font-semibold
                                uppercase
                                tracking-wide
                                text-gray-400
                            "
                        >
                            Description
                        </h3>

                        <p className="text-gray-300">
                            {permission.description}
                        </p>

                    </div>

                    {/* Summary */}

                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-4
                        "
                    >

                        <div
                            className="
                                rounded-xl
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-4
                            "
                        >

                            <div className="flex items-center gap-2">

                                <FolderOpen
                                    size={18}
                                    className="text-blue-400"
                                />

                                <span className="text-sm text-gray-400">
                                    Module
                                </span>

                            </div>

                            <div className="mt-3">

                                <span
                                    className={`
                                        inline-flex
                                        rounded-full
                                        px-3
                                        py-1
                                        text-sm
                                        font-medium
                                        ${moduleStyle.bg}
                                        ${moduleStyle.text}
                                    `}
                                >
                                    {permission.module}
                                </span>

                            </div>

                        </div>

                        <div
                            className="
                                rounded-xl
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-4
                            "
                        >

                            <div className="flex items-center gap-2">

                                <ShieldCheck
                                    size={18}
                                    className="text-green-400"
                                />

                                <span className="text-sm text-gray-400">
                                    Action
                                </span>

                            </div>

                            <p
                                className="
                                    mt-3
                                    text-2xl
                                    font-bold
                                    text-white
                                "
                            >
                                {permission.action}
                            </p>

                        </div>

                    </div>

                    {/* Statistics */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-5
                        "
                    >

                        <h3
                            className="
                                mb-4
                                text-sm
                                font-semibold
                                uppercase
                                tracking-wide
                                text-gray-400
                            "
                        >
                            Usage
                        </h3>

                        <div className="space-y-4">

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-2">

                                    <Users
                                        size={18}
                                        className="text-amber-400"
                                    />

                                    <span className="text-gray-300">
                                        Assigned Roles
                                    </span>

                                </div>

                                <span
                                    className="
                                        rounded-full
                                        bg-amber-500/10
                                        px-3
                                        py-1
                                        text-sm
                                        font-semibold
                                        text-amber-400
                                    "
                                >
                                    {permission.roleCount}
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Timeline */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-5
                        "
                    >

                        <h3
                            className="
                                mb-4
                                text-sm
                                font-semibold
                                uppercase
                                tracking-wide
                                text-gray-400
                            "
                        >
                            Timeline
                        </h3>

                        <div className="space-y-4">

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-2">

                                    <CalendarDays
                                        size={18}
                                        className="text-blue-400"
                                    />

                                    <span className="text-gray-300">
                                        Created
                                    </span>

                                </div>

                                <span className="text-white">
                                    {permission.createdAt}
                                </span>

                            </div>

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-2">

                                    <CalendarDays
                                        size={18}
                                        className="text-green-400"
                                    />

                                    <span className="text-gray-300">
                                        Last Updated
                                    </span>

                                </div>

                                <span className="text-white">
                                    {permission.updatedAt}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default PermissionDetailsDrawer;