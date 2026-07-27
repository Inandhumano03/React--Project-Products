import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";

import type { RegisterFormProps } from "./register.types";

import {
    registerSchema,
    REGISTER_DEFAULT_VALUES,
    ROLE_OPTIONS,
} from "./register.utils";

const RegisterForm = ({
    onSubmit,
}: RegisterFormProps) => {
    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: REGISTER_DEFAULT_VALUES,
    });

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
        >
            {/* First Name & Last Name */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    label="First Name"
                    placeholder="Enter first name"
                    variant="dark"
                    error={errors.firstName?.message}
                    {...register("firstName")}
                />

                <Input
                    label="Last Name"
                    placeholder="Enter last name"
                    variant="dark"
                    error={errors.lastName?.message}
                    {...register("lastName")}
                />
            </div>

            {/* Email */}

            <Input
                label="Email"
                type="email"
                placeholder="Enter email"
                variant="dark"
                error={errors.email?.message}
                {...register("email")}
            />

            {/* Phone */}

            <Input
                label="Phone"
                type="tel"
                placeholder="9876543210"
                variant="dark"
                error={errors.phone?.message}
                {...register("phone")}
            />

            {/* Role */}

            <div>
                <label className="mb-2 block text-sm font-medium text-zinc-200">
                    Role
                </label>

                <select
                    {...register("roleId", {
                        valueAsNumber: true,
                    })}
                    className="
                        h-14
                        w-full
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        px-5
                        text-white
                        outline-none
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:border-white/20
                        focus:border-amber-400
                        focus:ring-4
                        focus:ring-amber-400/20
                    "
                >
                    {ROLE_OPTIONS.map((role) => (
                        <option
                            key={role.value}
                            value={role.value}
                            className="bg-neutral-900 text-white"
                        >
                            {role.label}
                        </option>
                    ))}
                </select>

                {errors.roleId && (
                    <p className="mt-2 text-sm text-red-400">
                        {errors.roleId.message}
                    </p>
                )}
            </div>

            {/* Password */}

            <Input
                label="Password"
                type={
                    showPassword
                        ? "text"
                        : "password"
                }
                placeholder="Enter password"
                variant="dark"
                error={errors.password?.message}
                rightIcon={
                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(
                                !showPassword
                            )
                        }
                        className="
                            text-zinc-400
                            transition-colors
                            hover:text-amber-400
                        "
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                }
                {...register("password")}
            />

            {/* Confirm Password */}

            <Input
                label="Confirm Password"
                type={
                    showConfirmPassword
                        ? "text"
                        : "password"
                }
                placeholder="Confirm password"
                variant="dark"
                error={
                    errors.confirmPassword
                        ?.message
                }
                rightIcon={
                    <button
                        type="button"
                        onClick={() =>
                            setShowConfirmPassword(
                                !showConfirmPassword
                            )
                        }
                        className="
                            text-zinc-400
                            transition-colors
                            hover:text-amber-400
                        "
                    >
                        {showConfirmPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                }
                {...register(
                    "confirmPassword"
                )}
            />

            {/* Terms */}

            <div>
                <label className="flex items-start gap-3">
                    <input
                        type="checkbox"
                        className="
                            mt-1
                            accent-amber-500
                        "
                        {...register("terms")}
                    />

                    <span className="text-sm text-zinc-400">
                        I agree to the{" "}
                        <Link
                            to="/terms"
                            className="
                                font-medium
                                text-amber-500
                                transition-colors
                                hover:text-amber-400
                            "
                        >
                            Terms & Conditions
                        </Link>
                    </span>
                </label>

                {errors.terms && (
                    <p className="mt-2 text-sm text-red-400">
                        {errors.terms.message}
                    </p>
                )}
            </div>

            {/* Submit */}

            <Button
                type="submit"
                fullWidth
                disabled={isSubmitting}
            >
                {isSubmitting
                    ? "Creating Account..."
                    : "Create Account"}
            </Button>

            {/* Login */}

            <p className="text-center text-sm text-zinc-400">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="
                        font-semibold
                        text-amber-500
                        transition-colors
                        hover:text-amber-400
                    "
                >
                    Sign In
                </Link>
            </p>
        </form>
    );
};

export default RegisterForm;