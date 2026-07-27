import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Card from "../../../components/common/Card";
import Container from "../../../components/common/Container";

import RegisterBanner from "./RegisterBanner";
import RegisterForm from "./RegisterForm";

import {
    REGISTER_CONTENT,
    REGISTER_FEATURES,
} from "./register.utils";

import type {
    ApiErrorResponse,
    RegisterFormData,
    RegisterRequest,
} from "./register.types";

import { register } from "../../../services/auth.service";

const Register = () => {
    const navigate = useNavigate();

    const handleRegister = async (
        data: RegisterFormData
    ) => {
        try {
            const payload: RegisterRequest = {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                phone: data.phone,
                password: data.password,
                roleId: data.roleId,
            };

            const response = await register(data);

            toast.success(
                response.message ??
                    "Registration successful!"
            );

            navigate("/login");
        } catch (err: any) {
            const error =
                err.response?.data as ApiErrorResponse;

            toast.error(
                error?.hint?.field ||
                    error?.message ||
                    "Registration failed."
            );

            console.error(err);
        }
    };

    return (
        <section className="min-h-screen bg-neutral-950 pt-24">
            <Container>
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

                    {/* Left Banner */}

                    <RegisterBanner
                        content={REGISTER_CONTENT}
                        features={REGISTER_FEATURES}
                    />

                    {/* Right Form */}

                    <Card className="rounded-3xl p-8 shadow-2xl lg:p-10">

                        <div className="mb-8">
                            <h2 className="text-3xl font-bold">
                                Create Account
                            </h2>

                            <p className="mt-2 text-gray-500">
                                Fill in your details to create
                                your Tea House account.
                            </p>
                        </div>

                        <RegisterForm
                            onSubmit={handleRegister}
                        />

                    </Card>

                </div>
            </Container>
        </section>
    );
};

export default Register;