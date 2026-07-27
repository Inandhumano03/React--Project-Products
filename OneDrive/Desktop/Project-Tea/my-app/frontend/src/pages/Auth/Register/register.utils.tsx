// register.utils.ts

import { z } from "zod";
import {
  Coffee,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import type {
  RegisterContent,
  RegisterFeature,
  RegisterFormData,
  RoleOption,
} from "./register.types";

/* -------------------------------------------------------------------------- */
/*                              Zod Validation                                */
/* -------------------------------------------------------------------------- */

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name cannot exceed 50 characters"),

    lastName: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name cannot exceed 50 characters"),

    email: z
      .string()
      .trim()
      .email("Please enter a valid email address"),

    phone: z
      .string()
      .trim()
      .regex(
        /^[6-9]\d{9}$/,
        "Please enter a valid 10-digit mobile number"
      ),

   roleId: z
    .number()
    .min(1, "Please select a role"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
        "Password must contain uppercase, lowercase, number and special character"
      ),

    confirmPassword: z.string(),

    terms: z.boolean().refine((value) => value === true, {
      message: "Please accept the Terms & Conditions",
    }),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      path: ["confirmPassword"],
      message: "Passwords do not match",
    }
  );

/* -------------------------------------------------------------------------- */
/*                           Default Form Values                              */
/* -------------------------------------------------------------------------- */

export const REGISTER_DEFAULT_VALUES: RegisterFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  roleId: 1,
  password: "",
  confirmPassword: "",
  terms: false,
};

/* -------------------------------------------------------------------------- */
/*                               Role Options                                 */
/* -------------------------------------------------------------------------- */

export const ROLE_OPTIONS: RoleOption[] = [
  {
    label: "Admin",
    value: 1,
  },
  {
    label: "User",
    value:2,
  },
  {
    label: "Manager",
    value: 3,
  },
];

/* -------------------------------------------------------------------------- */
/*                              Banner Content                                */
/* -------------------------------------------------------------------------- */

export const REGISTER_CONTENT: RegisterContent = {
  badge: "Join Tea House",
  title: "Create Your Account",
  subtitle:
    "Sign up to explore our premium tea collection, manage your orders, and enjoy a personalized shopping experience.",
};

/* -------------------------------------------------------------------------- */
/*                            Banner Features                                 */
/* -------------------------------------------------------------------------- */

export const REGISTER_FEATURES: RegisterFeature[] = [
  {
    id: 1,
    title: "Secure Authentication",
    description:
      "Your account is protected using JWT authentication and encrypted passwords.",
  },
  {
    id: 2,
    title: "Fast Ordering",
    description:
      "Browse premium teas, coffees and desserts with a smooth ordering experience.",
  },
  {
    id: 3,
    title: "Personal Dashboard",
    description:
      "Track orders, manage your profile and enjoy a personalized experience.",
  },
];

/* -------------------------------------------------------------------------- */
/*                           Floating Decorations                             */
/* -------------------------------------------------------------------------- */

export const REGISTER_DECORATIONS = [
  {
    id: 1,
    icon: <Coffee size={28} />,
    className: "top-10 left-8 text-amber-400/20",
  },
  {
    id: 2,
    icon: <Sparkles size={24} />,
    className: "top-40 right-10 text-yellow-300/20",
  },
  {
    id: 3,
    icon: <ShieldCheck size={28} />,
    className: "bottom-20 left-12 text-green-400/20",
  },
  {
    id: 4,
    icon: <Users size={26} />,
    className: "bottom-8 right-16 text-orange-400/20",
  },
];

/* -------------------------------------------------------------------------- */
/*                              Helper Methods                                */
/* -------------------------------------------------------------------------- */

export const getRegisterContent = (): RegisterContent =>
  REGISTER_CONTENT;

export const getRegisterFeatures =
  (): RegisterFeature[] =>
    REGISTER_FEATURES;

export const getRoleOptions = (): RoleOption[] =>
  ROLE_OPTIONS;

export const getDefaultRegisterValues =
  (): RegisterFormData =>
    REGISTER_DEFAULT_VALUES;

/* -------------------------------------------------------------------------- */
/*                           Fetch Configuration                              */
/* -------------------------------------------------------------------------- */

export const fetchRegisterConfig = async () => {
  return Promise.resolve({
    content: REGISTER_CONTENT,
    features: REGISTER_FEATURES,
    roles: ROLE_OPTIONS,
  });
};