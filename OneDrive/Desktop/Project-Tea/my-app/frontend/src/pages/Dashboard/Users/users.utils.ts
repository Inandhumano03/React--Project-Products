import type{
    User,
    UserRole,
    UserStatus,
} from "./users.types";

/* -------------------------------------------------------------------------- */
/*                                  Mock Users                                */
/* -------------------------------------------------------------------------- */

export const USERS: User[] = [
    {
        id: 1,
        firstName: "Nandha",
        lastName: "Kumar",
        email: "nandha@example.com",
        phone: "+91 9876543210",
        avatar: "https://i.pravatar.cc/150?img=1",
        role: "Admin",
        status: "Active",
        joinedDate: "2026-01-15",
        lastLogin: "2026-07-22",
    },
    {
        id: 2,
        firstName: "Rahul",
        lastName: "Sharma",
        email: "rahul@example.com",
        phone: "+91 9123456780",
        avatar: "https://i.pravatar.cc/150?img=2",
        role: "Manager",
        status: "Active",
        joinedDate: "2026-02-08",
        lastLogin: "2026-07-21",
    },
    {
        id: 3,
        firstName: "Priya",
        lastName: "Menon",
        email: "priya@example.com",
        phone: "+91 9988776655",
        avatar: "https://i.pravatar.cc/150?img=5",
        role: "Customer",
        status: "Inactive",
        joinedDate: "2026-03-19",
        lastLogin: "2026-07-10",
    },
    {
        id: 4,
        firstName: "Arjun",
        lastName: "Kumar",
        email: "arjun@example.com",
        phone: "+91 9871234567",
        avatar: "https://i.pravatar.cc/150?img=8",
        role: "Customer",
        status: "Suspended",
        joinedDate: "2026-04-02",
        lastLogin: "2026-06-28",
    },
];

/* -------------------------------------------------------------------------- */
/*                               Role Styles                                  */
/* -------------------------------------------------------------------------- */

export const ROLE_STYLES: Record<
    UserRole,
    {
        bg: string;
        text: string;
    }
> = {
    Admin: {
        bg: "bg-red-500/10",
        text: "text-red-400",
    },

    Manager: {
        bg: "bg-blue-500/10",
        text: "text-blue-400",
    },

    Customer: {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
    },
};

/* -------------------------------------------------------------------------- */
/*                              Status Styles                                 */
/* -------------------------------------------------------------------------- */

export const USER_STATUS_STYLES: Record<
    UserStatus,
    {
        bg: string;
        text: string;
    }
> = {
    Active: {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
    },

    Inactive: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-400",
    },

    Suspended: {
        bg: "bg-red-500/10",
        text: "text-red-400",
    },
};

/* -------------------------------------------------------------------------- */
/*                                Helper Arrays                               */
/* -------------------------------------------------------------------------- */

export const USER_ROLES: UserRole[] = [
    "Admin",
    "Manager",
    "Customer",
];

export const USER_STATUSES: UserStatus[] = [
    "Active",
    "Inactive",
    "Suspended",
];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const getFullName = (
    user: User
): string =>
    `${user.firstName} ${user.lastName}`;

export const getInitials = (
    user: User
): string =>
    `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;

export const formatPhone = (
    phone: string
): string => phone;