import { motion } from "framer-motion";

import {

    Camera,

    Mail,

    Phone,

    ShieldCheck,

} from "lucide-react";

import type {

    UserProfile,

} from "../profile.types";

interface ProfileAvatarProps {

    profile: UserProfile;

}

const ProfileAvatar = ({

    profile,

}: ProfileAvatarProps) => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                x: -20,
            }}

            animate={{
                opacity: 1,
                x: 0,
            }}

            transition={{
                duration: 0.4,
            }}

            className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-8
                shadow-xl
            "
        >

            <div
                className="
                    flex
                    flex-col
                    items-center
                "
            >

                <div
                    className="
                        relative
                        h-44
                        w-44
                    "
                >

                    <img

                        src={
                            profile.profilePic ??
                            "https://ui-avatars.com/api/?background=1f1f1f&color=ffffff&size=256&name=" +
                                profile.firstName +
                                "+" +
                                profile.lastName
                        }

                        alt="Profile"

                        className="
                            h-full
                            w-full
                            rounded-full
                            border-4
                            border-amber-500
                            object-cover
                            shadow-2xl
                        "
                    />

                    <button
                        className="
                            absolute
                            bottom-2
                            right-2
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            bg-amber-500
                            text-black
                            shadow-lg
                            transition
                            hover:scale-105
                        "
                    >

                        <Camera size={18} />

                    </button>

                </div>

                <h2
                    className="
                        mt-6
                        text-3xl
                        font-bold
                        text-white
                    "
                >
                    {profile.firstName} {profile.lastName}
                </h2>

                <p
                    className="
                        mt-2
                        text-zinc-400
                    "
                >
                    {profile.email}
                </p>

                <div
                    className="
                        mt-8
                        w-full
                        space-y-5
                    "
                >

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                            text-zinc-300
                        "
                    >

                        <Mail
                            size={18}
                            className="text-amber-400"
                        />

                        {profile.email}

                    </div>

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                            text-zinc-300
                        "
                    >

                        <Phone
                            size={18}
                            className="text-amber-400"
                        />

                        {profile.phoneNumber}

                    </div>

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                            text-zinc-300
                        "
                    >

                        <ShieldCheck
                            size={18}
                            className="text-green-400"
                        />

                        {profile.accountStatus}

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

export default ProfileAvatar;