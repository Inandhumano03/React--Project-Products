import { useState } from "react";
import {
    EyeIcon,
    EyeSlashIcon,
} from "@heroicons/react/24/outline";

import type { InputProps } from "./input.types";

const Input = ({
    label,
    error,
    leftIcon,
    rightIcon,
    variant = "dark",
    type = "text",
    className = "",
    id,
    ...props
}: InputProps) => {
    const [showPassword, setShowPassword] =
        useState(false);

    const inputType =
        type === "password"
            ? showPassword
                ? "text"
                : "password"
            : type;

    const isDark = variant === "dark";

    return (
        <div className="w-full">
            {/* Label */}

            <label
                htmlFor={id}
                className={`
                    mb-2
                    block
                    text-sm
                    font-medium
                    tracking-wide
                    ${
                        isDark
                            ? "text-zinc-200"
                            : "text-zinc-800"
                    }
                `}
            >
                {label}
            </label>

            <div className="relative group">
                {/* Left Icon */}

                {leftIcon && (
                    <div
                        className={`
                            absolute
                            left-4
                            top-1/2
                            z-10
                            flex
                            h-5
                            w-5
                            -translate-y-1/2
                            items-center
                            justify-center
                            pointer-events-none
                            transition-colors
                            ${
                                isDark
                                    ? "text-zinc-400 group-focus-within:text-amber-400"
                                    : "text-zinc-500 group-focus-within:text-amber-500"
                            }
                        `}
                    >
                        {leftIcon}
                    </div>
                )}

                {/* Input */}

                <input
                    id={id}
                    type={inputType}
                    className={`
                        h-14
                        w-full
                        rounded-2xl
                        border
                        px-5
                        outline-none
                        transition-all
                        duration-300

                        ${
                            leftIcon
                                ? "pl-12"
                                : ""
                        }

                        ${
                            type === "password" ||
                            rightIcon
                                ? "pr-12"
                                : ""
                        }

                        ${
                            isDark
                                ? `
                                    border-white/10
                                    bg-white/5
                                    text-white
                                    placeholder:text-zinc-500
                                    backdrop-blur-xl
                                    hover:border-white/20
                                    focus:bg-white/10
                                `
                                : `
                                    border-zinc-300
                                    bg-white
                                    text-zinc-900
                                    placeholder:text-zinc-500
                                    hover:border-zinc-400
                                    focus:bg-white
                                `
                        }

                        focus:border-amber-400
                        focus:ring-4
                        focus:ring-amber-400/20

                        ${
                            error
                                ? "border-red-500"
                                : ""
                        }

                        ${className}
                    `}
                    {...props}
                />

                {/* Password Toggle */}

                {type === "password" && (
                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(
                                !showPassword
                            )
                        }
                        className={`
                            absolute
                            right-4
                            top-1/2
                            -translate-y-1/2
                            transition-colors
                            duration-300
                            hover:text-amber-400
                            ${
                                isDark
                                    ? "text-zinc-400"
                                    : "text-zinc-500"
                            }
                        `}
                    >
                        {showPassword ? (
                            <EyeSlashIcon className="h-5 w-5" />
                        ) : (
                            <EyeIcon className="h-5 w-5" />
                        )}
                    </button>
                )}

                {/* Right Icon */}

                {rightIcon &&
                    type !== "password" && (
                        <div
                            className={`
                                absolute
                                right-4
                                top-1/2
                                -translate-y-1/2
                                ${
                                    isDark
                                        ? "text-zinc-400"
                                        : "text-zinc-500"
                                }
                            `}
                        >
                            {rightIcon}
                        </div>
                    )}
            </div>

            {/* Error */}

            {error && (
                <p className="mt-2 text-sm text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;