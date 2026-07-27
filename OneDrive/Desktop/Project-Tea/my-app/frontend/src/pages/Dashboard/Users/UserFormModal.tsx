import { useEffect, useState } from "react";
import { X } from "lucide-react";

import type{
    User,
    UserFormModalProps,
    UserRole,
    UserStatus,
} from "./users.types";

import {
    USER_ROLES,
    USER_STATUSES,
} from "./users.utils";

const UserFormModal = ({
    open,
    user,
    onClose,
    onSubmit,
}: UserFormModalProps) => {

    const initialState: User = {
        id: 0,
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        avatar: "",
        role: "Customer",
        status: "Active",
        joinedDate: new Date()
            .toISOString()
            .split("T")[0],
        lastLogin: "-",
    };

    const [formData, setFormData] =
        useState<User>(initialState);

    useEffect(() => {

        if (user) {
            setFormData(user);
        } else {
            setFormData(initialState);
        }

    }, [user, open]);

    if (!open) return null;

    const handleChange = <
        K extends keyof User
    >(
        key: K,
        value: User[K]
    ) => {

        setFormData((previous) => ({
            ...previous,
            [key]: value,
        }));

    };

    const handleSubmit = (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        onSubmit(formData);

    };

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
                    max-w-2xl
                    rounded-2xl
                    border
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
                        {user
                            ? "Edit User"
                            : "Add User"}
                    </h2>

                    <button
                        onClick={onClose}
                    >
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 p-6"
                >

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                First Name
                            </label>

                            <input
                                value={formData.firstName}
                                onChange={(e) =>
                                    handleChange(
                                        "firstName",
                                        e.target.value
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    p-3
                                    text-white
                                    outline-none
                                    focus:border-amber-500
                                "
                            />

                        </div>

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                Last Name
                            </label>

                            <input
                                value={formData.lastName}
                                onChange={(e) =>
                                    handleChange(
                                        "lastName",
                                        e.target.value
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    p-3
                                    text-white
                                    outline-none
                                    focus:border-amber-500
                                "
                            />

                        </div>

                    </div>

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                Email
                            </label>

                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    handleChange(
                                        "email",
                                        e.target.value
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    p-3
                                    text-white
                                    outline-none
                                    focus:border-amber-500
                                "
                            />

                        </div>

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                Phone
                            </label>

                            <input
                                value={formData.phone}
                                onChange={(e) =>
                                    handleChange(
                                        "phone",
                                        e.target.value
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    p-3
                                    text-white
                                    outline-none
                                    focus:border-amber-500
                                "
                            />

                        </div>

                    </div>

                    <div>

                        <label className="mb-2 block text-sm text-gray-400">
                            Avatar URL
                        </label>

                        <input
                            value={formData.avatar}
                            onChange={(e) =>
                                handleChange(
                                    "avatar",
                                    e.target.value
                                )
                            }
                            className="
                                w-full
                                rounded-lg
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                p-3
                                text-white
                                outline-none
                                focus:border-amber-500
                            "
                        />

                    </div>

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                Role
                            </label>

                            <select
                                value={formData.role}
                                onChange={(e) =>
                                    handleChange(
                                        "role",
                                        e.target
                                            .value as UserRole
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    p-3
                                    text-white
                                "
                            >

                                {USER_ROLES.map(
                                    (role) => (

                                        <option
                                            key={role}
                                            value={role}
                                        >
                                            {role}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                Status
                            </label>

                            <select
                                value={formData.status}
                                onChange={(e) =>
                                    handleChange(
                                        "status",
                                        e.target
                                            .value as UserStatus
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    p-3
                                    text-white
                                "
                            >

                                {USER_STATUSES.map(
                                    (status) => (

                                        <option
                                            key={status}
                                            value={status}
                                        >
                                            {status}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>

                    </div>

                    <div
                        className="
                            flex
                            justify-end
                            gap-3
                            pt-4
                        "
                    >

                        <button
                            type="button"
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
                            type="submit"
                            className="
                                rounded-lg
                                bg-amber-500
                                px-5
                                py-2
                                font-medium
                                text-black
                                transition
                                hover:bg-amber-400
                            "
                        >
                            {user
                                ? "Update User"
                                : "Create User"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default UserFormModal;