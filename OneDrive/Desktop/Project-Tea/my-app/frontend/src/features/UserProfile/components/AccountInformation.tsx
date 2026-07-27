import { motion } from "framer-motion";

import {
    ShieldCheck,
    UserCog,
    CalendarDays,
    Clock3,
    Mail,
} from "lucide-react";

import type {
    UserProfile,
} from "../profile.types";

interface AccountInformationProps {

    profile: UserProfile;

}

const formatDate = (
    value: string | null,
) => {

    if (!value) {

        return "-";

    }

    return new Date(value).toLocaleString(
        "en-IN",
        {
            dateStyle: "medium",
            timeStyle: "short",
        },
    );

};

const AccountInformation = ({
    profile,
}: AccountInformationProps) => {

    const accountDetails = [

        {
            icon: (
                <Mail
                    size={18}
                    className="text-amber-400"
                />
            ),
            label: "Email Address",
            value: profile.email,
        },

        {
            icon: (
                <UserCog
                    size={18}
                    className="text-blue-400"
                />
            ),
            label: "Role ID",
            value: profile.roleId,
        },

        {
            icon: (
                <ShieldCheck
                    size={18}
                    className="text-green-400"
                />
            ),
            label: "Account Status",
            value: profile.accountStatus,
        },

        {
            icon: (
                <Clock3
                    size={18}
                    className="text-purple-400"
                />
            ),
            label: "Last Login",
            value: formatDate(
                profile.lastLogin,
            ),
        },

        {
            icon: (
                <CalendarDays
                    size={18}
                    className="text-orange-400"
                />
            ),
            label: "Created On",
            value: formatDate(
                profile.createdAt,
            ),
        },

        {
            icon: (
                <CalendarDays
                    size={18}
                    className="text-pink-400"
                />
            ),
            label: "Last Updated",
            value: formatDate(
                profile.updatedAt,
            ),
        },

    ];

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 20,
            }}

            animate={{
                opacity: 1,
                y: 0,
            }}

            transition={{
                duration: 0.35,
            }}

            className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
                shadow-xl
            "
        >

            {/* Header */}

            <div
                className="
                    mb-8
                    flex
                    items-center
                    gap-3
                "
            >

                <ShieldCheck
                    size={24}
                    className="text-amber-400"
                />

                <div>

                    <h2
                        className="
                            text-2xl
                            font-bold
                            text-white
                        "
                    >
                        Account Information
                    </h2>

                    <p
                        className="
                            mt-1
                            text-sm
                            text-zinc-400
                        "
                    >
                        These values are maintained
                        by the system and cannot be edited.
                    </p>

                </div>

            </div>

            {/* Details */}

            <div
                className="
                    grid
                    gap-5
                    md:grid-cols-2
                "
            >

                {accountDetails.map((item) => (

                    <div

                        key={item.label}

                        className="
                            rounded-2xl
                            border
                            border-white/10
                            bg-[#181513]
                            p-5
                            transition
                            hover:border-amber-500/30
                        "
                    >

                        <div
                            className="
                                mb-3
                                flex
                                items-center
                                gap-2
                            "
                        >

                            {item.icon}

                            <span
                                className="
                                    text-sm
                                    font-medium
                                    text-zinc-400
                                "
                            >
                                {item.label}
                            </span>

                        </div>

                        <p
                            className="
                                break-words
                                text-lg
                                font-semibold
                                text-white
                            "
                        >
                            {item.value}
                        </p>

                    </div>

                ))}

            </div>

            {/* Footer */}

            <div
                className="
                    mt-8
                    rounded-2xl
                    border
                    border-amber-500/20
                    bg-amber-500/10
                    p-5
                "
            >

                <p
                    className="
                        text-sm
                        leading-6
                        text-amber-300
                    "
                >
                    <strong>
                        Note:
                    </strong>{" "}
                    Your email address, account
                    status, role, and timestamps
                    are managed by the system.
                    Contact an administrator if
                    any of these values need to
                    be changed.
                </p>

            </div>

        </motion.div>

    );

};

export default AccountInformation;