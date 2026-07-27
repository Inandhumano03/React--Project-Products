import { X, ShieldCheck, Users } from "lucide-react";

import type{
    RolePermissionsDrawerProps,
} from "./roles.types";

import {
    MODULE_STYLES,
    groupPermissions,
} from "./roles.utils";

const RolePermissionsDrawer = ({
    open,
    role,
    onClose,
}: RolePermissionsDrawerProps) => {

    if (!open || !role) return null;

    const groupedPermissions =
        groupPermissions(role.permissions);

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
                            {role.name}
                        </h2>

                        <p className="mt-1 text-sm text-gray-400">
                            Role Permissions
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

                {/* Content */}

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
                            {role.description}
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

                                <Users
                                    size={18}
                                    className="text-amber-400"
                                />

                                <span className="text-sm text-gray-400">
                                    Assigned Users
                                </span>

                            </div>

                            <p
                                className="
                                    mt-3
                                    text-3xl
                                    font-bold
                                    text-white
                                "
                            >
                                {role.userCount}
                            </p>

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
                                    Permissions
                                </span>

                            </div>

                            <p
                                className="
                                    mt-3
                                    text-3xl
                                    font-bold
                                    text-white
                                "
                            >
                                {role.permissions.length}
                            </p>

                        </div>

                    </div>

                    {/* Permissions */}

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

                                return (

                                    <div
                                        key={module}
                                        className="
                                            rounded-xl
                                            border
                                            border-[#2B2622]
                                            bg-[#1B1715]
                                            p-5
                                        "
                                    >

                                        <div
                                            className="
                                                mb-4
                                                flex
                                                items-center
                                                justify-between
                                            "
                                        >

                                            <span
                                                className={`
                                                    rounded-full
                                                    px-3
                                                    py-1
                                                    text-sm
                                                    font-medium
                                                    ${style.bg}
                                                    ${style.text}
                                                `}
                                            >
                                                {module}
                                            </span>

                                            <span className="text-sm text-gray-500">
                                                {
                                                    permissions.length
                                                }{" "}
                                                Permissions
                                            </span>

                                        </div>

                                        <div className="space-y-3">

                                            {permissions.map(
                                                (
                                                    permission
                                                ) => (

                                                    <div
                                                        key={
                                                            permission.id
                                                        }
                                                        className="
                                                            rounded-lg
                                                            border
                                                            border-[#2B2622]
                                                            bg-[#171412]
                                                            p-4
                                                        "
                                                    >

                                                        <h4
                                                            className="
                                                                font-medium
                                                                text-white
                                                            "
                                                        >
                                                            {
                                                                permission.name
                                                            }
                                                        </h4>

                                                        <p
                                                            className="
                                                                mt-1
                                                                text-sm
                                                                text-gray-400
                                                            "
                                                        >
                                                            {
                                                                permission.description
                                                            }
                                                        </p>

                                                    </div>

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

        </div>

    );

};

export default RolePermissionsDrawer;