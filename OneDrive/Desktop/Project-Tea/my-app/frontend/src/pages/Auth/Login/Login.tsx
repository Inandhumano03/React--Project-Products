import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import Card from "../../../components/common/Card";
import Container from "../../../components/common/Container";

import LoginBanner from "./LoginBanner";
import LoginForm from "./LoginForm";

import type { LoginFormData } from "./login.types";

import {
    LOGIN_CONTENT,
    LOGIN_FEATURES,
} from "./login.utils";

import { login as loginService } from "../../../services/auth.service";
import { useAuth } from "../../../context/AuthContext";

const Login = () => {
    const navigate = useNavigate();

    const { login } = useAuth();

    const handleLogin = async (
        data: LoginFormData
    ) => {
        try {
            const response = await loginService(data);

            // Store token & user
            login(
                response.accessToken,
                response.user
            );

            toast.success("Login Successful!");

            const role =
                typeof response.user.role === "string"
                    ? response.user.role.toUpperCase()
                    : response.user.role?.name?.toUpperCase();

            switch (role) {
                case "ADMIN":
                    navigate("/dashboard/products", {
                        replace: true,
                    });
                    break;

                case "MANAGER":
                    navigate("/dashboard/products", {
                        replace: true,
                    });
                    break;

                default:
                    navigate("/", {
                        replace: true,
                    });
            }
        } catch (error: any) {
            console.error(error);

            toast.error(
                error?.response?.data?.message ??
                "Invalid email or password."
            );
        }
    };

    return (
        <section
            className="
                min-h-screen
                bg-neutral-950
                pt-32
                pb-16
            "
        >
            <Container>
                <div
                    className="
                        grid
                        gap-12
                        lg:grid-cols-2
                        lg:items-center
                    "
                >
                    {/* Left Side */}

                    <LoginBanner
                        content={LOGIN_CONTENT}
                        features={LOGIN_FEATURES}
                    />

                    {/* Right Side */}

                    <Card
                        className="
                            rounded-3xl
                            p-8
                            shadow-2xl
                            lg:p-10
                        "
                    >
                        <div className="mb-8 text-center">
                            <h2 className="text-3xl font-bold text-white">
                                Welcome Back
                            </h2>

                            <p className="mt-2 text-gray-400">
                                Sign in to access your Tea House account.
                            </p>
                        </div>

                        <LoginForm
                            onSubmit={handleLogin}
                        />
                    </Card>
                </div>
            </Container>
        </section>
    );
};

export default Login;