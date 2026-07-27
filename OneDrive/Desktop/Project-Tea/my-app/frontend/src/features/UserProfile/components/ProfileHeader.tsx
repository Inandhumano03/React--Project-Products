import { motion } from "framer-motion";
import { UserCircle2 } from "lucide-react";

const ProfileHeader = () => {

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: -20,
            }}

            animate={{
                opacity: 1,
                y: 0,
            }}

            transition={{
                duration: 0.4,
            }}

            className="
                flex
                items-center
                justify-between
            "
        >

            <div>

                <div
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        bg-amber-500/10
                        px-4
                        py-2
                        text-sm
                        font-medium
                        text-amber-400
                    "
                >

                    <UserCircle2 size={18} />

                    My Account

                </div>

                <h1
                    className="
                        mt-5
                        text-5xl
                        font-bold
                        tracking-tight
                        text-white
                    "
                >
                    Profile Settings
                </h1>

                <p
                    className="
                        mt-3
                        max-w-2xl
                        text-zinc-400
                        leading-7
                    "
                >
                    Manage your account information, personal
                    details and profile picture.
                </p>

            </div>

        </motion.div>

    );

};

export default ProfileHeader;