import { ChevronDown, UserCircle2 } from "lucide-react";

import type{ AdminProfileProps } from "./topbar.types";

const AdminProfile = ({
    profile,
}: AdminProfileProps) => {
    return (
        <button
            className="
                flex
                items-center
                gap-3
                rounded-xl
                border
                border-[#2B2622]
                bg-[#171412]
                px-4
                py-2
            "
        >
            <UserCircle2
                size={40}
                className="text-amber-500"
            />

            <div className="text-left">
                <p className="text-sm font-semibold text-black">
                    {profile.name}
                </p>

                <p className="text-xs text-gray-400">
                    {profile.role}
                </p>
            </div>

            <ChevronDown
                size={18}
                className="text-gray-400"
            />
        </button>
    );
};

export default AdminProfile;