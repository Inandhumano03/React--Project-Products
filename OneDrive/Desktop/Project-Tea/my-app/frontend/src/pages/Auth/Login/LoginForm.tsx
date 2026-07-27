import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";

import type { LoginFormProps } from "./login.types";
import { LOGIN_DEFAULT_VALUES } from "./login.utils";

const loginSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Enter a valid email"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters"),

    rememberMe: z.boolean(),
});

type LoginSchema = z.infer<typeof loginSchema>;

const LoginForm = ({
    onSubmit,
}: LoginFormProps) => {
    const [showPassword, setShowPassword] =
        useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: LOGIN_DEFAULT_VALUES,
    });

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 text-white"
        >
            {/* Email */}

            <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                variant="dark"
                error={errors.email?.message}
                {...register("email")}
            />

            {/* Password */}

            <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                variant="dark"
                error={errors.password?.message}
                rightIcon={
                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(!showPassword)
                        }
                        className="text-zinc-400 hover:text-amber-400 transition-colors"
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

            {/* Remember Me */}

            <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-400">
                    <input
                        type="checkbox"
                        className="accent-amber-500"
                        {...register("rememberMe")}
                    />

                    Remember Me
                </label>

                <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-amber-500 transition-colors hover:text-amber-400"
                >
                    Forgot Password?
                </Link>
            </div>

            {/* Submit */}

            <Button
                type="submit"
                fullWidth
            >
                Sign In
            </Button>

            {/* Register */}

            <p className="text-center text-sm text-gray-400">
                Don't have an account?{" "}
                <Link
                    to="/register"
                    className="font-semibold text-amber-500 transition-colors hover:text-amber-400"
                >
                    Create Account
                </Link>
            </p>
        </form>
    );
};

export default LoginForm;