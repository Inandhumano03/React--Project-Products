import { useEffect, useState } from "react";
import { X } from "lucide-react";

import type{
    PermissionFormData,
    PermissionFormModalProps,
} from "./permissions.types";

import {
    MODULES,
    ACTIONS,
} from "./permissions.utils";

const PermissionFormModal = ({
    open,
    permission,
    onClose,
    onSubmit,
}: PermissionFormModalProps) => {

    const [formData, setFormData] =
        useState<PermissionFormData>({
            name: "",
            description: "",
            module: MODULES[0],
            action: ACTIONS[0],
        });

    useEffect(() => {

        if (permission) {

            setFormData({
                name: permission.name,
                description: permission.description,
                module: permission.module,
                action: permission.action,
            });

        } else {

            setFormData({
                name: "",
                description: "",
                module: MODULES[0],
                action: ACTIONS[0],
            });

        }

    }, [permission, open]);

    if (!open) return null;

    const handleChange = (
        field: keyof PermissionFormData,
        value: string
    ) => {

        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));

    };

    const handleSubmit = () => {

        if (
            !formData.name.trim() ||
            !formData.description.trim()
        ) {
            return;
        }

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
                        {permission
                            ? "Edit Permission"
                            : "Create Permission"}
                    </h2>

                    <button
                        onClick={onClose}
                        className="
                            rounded-lg
                            p-2
                            hover:bg-[#24201D]
                        "
                    >
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Body */}

                <div className="space-y-6 p-6">

                    {/* Permission Name */}

                    <div>

                        <label className="mb-2 block text-sm text-gray-400">
                            Permission Name
                        </label>

                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                                handleChange(
                                    "name",
                                    e.target.value
                                )
                            }
                            className="
                                w-full
                                rounded-lg
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                px-4
                                py-3
                                text-white
                                outline-none
                                focus:border-amber-500
                            "
                            placeholder="Enter permission name"
                        />

                    </div>

                    {/* Description */}

                    <div>

                        <label className="mb-2 block text-sm text-gray-400">
                            Description
                        </label>

                        <textarea
                            rows={4}
                            value={formData.description}
                            onChange={(e) =>
                                handleChange(
                                    "description",
                                    e.target.value
                                )
                            }
                            className="
                                w-full
                                rounded-lg
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                px-4
                                py-3
                                text-white
                                outline-none
                                focus:border-amber-500
                            "
                            placeholder="Enter description"
                        />

                    </div>

                    <div className="grid gap-6 md:grid-cols-2">

                        {/* Module */}

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                Module
                            </label>

                            <select
                                value={formData.module}
                                onChange={(e) =>
                                    handleChange(
                                        "module",
                                        e.target.value
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    px-4
                                    py-3
                                    text-white
                                    outline-none
                                    focus:border-amber-500
                                "
                            >

                                {MODULES.map(
                                    (module) => (

                                        <option
                                            key={module}
                                            value={module}
                                        >
                                            {module}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>

                        {/* Action */}

                        <div>

                            <label className="mb-2 block text-sm text-gray-400">
                                Action
                            </label>

                            <select
                                value={formData.action}
                                onChange={(e) =>
                                    handleChange(
                                        "action",
                                        e.target.value
                                    )
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    bg-[#1B1715]
                                    px-4
                                    py-3
                                    text-white
                                    outline-none
                                    focus:border-amber-500
                                "
                            >

                                {ACTIONS.map(
                                    (action) => (

                                        <option
                                            key={action}
                                            value={action}
                                        >
                                            {action}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>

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
                        onClick={handleSubmit}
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
                        {permission
                            ? "Update Permission"
                            : "Create Permission"}
                    </button>

                </div>

            </div>

        </div>

    );

};

export default PermissionFormModal;