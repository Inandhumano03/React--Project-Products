import api from "./api";

import type {
    LoginFormData,
} from "../pages/Auth/Login/login.types";

import type {
    RegisterFormData,
} from "../pages/Auth/Register/register.types";
/* -------------------------------------------------------------------------- */
/*                              Authentication                                */
/* -------------------------------------------------------------------------- */

export const login = async (
    data: LoginFormData
) => {
    const response = await api.post(
        "/auth/login",
        {
            email: data.email,
            password: data.password,
        }
    );

    return response.data;
};

export const register = async (
    data: RegisterFormData
) => {
    const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneNumber: data.phone,
        password: data.password,
        roleId: data.roleId,
    };

    const response = await api.post(
        "/api/users",
        payload
    );

    return response.data;
};

export const logout = async () => {
    await api.post("/auth/logout");
};

export const refreshToken = async () => {

    const response =
        await api.post("/auth/refresh");

    return response.data;
};

export const forgotPassword = async (
  email: string
): Promise<void> => {
  await api.post("/auth/forgot-password", {
    email,
  });
};

export const resetPassword = async (
  token: string,
  password: string
): Promise<void> => {
  await api.post("/auth/reset-password", {
    token,
    password,
  });
};

export const getProfile = async () => {
  const response = await api.get("/auth/profile");

  return response.data;
};