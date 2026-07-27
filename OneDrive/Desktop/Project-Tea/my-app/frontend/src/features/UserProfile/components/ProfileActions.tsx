import { motion } from "framer-motion";

import {

    RotateCcw,

} from "lucide-react";
import { useNavigate } from "react-router-dom";
interface ProfileActionsProps {

    onSave: () => void;

    onCancel?: () => void;
    loading?: boolean;

}

const ProfileActions = ({
    onSave,
    onCancel,
    loading = false,
}: ProfileActionsProps) => {
    const navigate = useNavigate();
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
                flex
                justify-end
                gap-4
            "
        >

            <button

                type="button"

                onClick={() => {
                    onCancel?.();
                    navigate("/");
                }}

                className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    px-6
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-white/10
                "
            >

                <RotateCcw size={18} />

                Cancel

            </button>

            <button
                type="button"
                onClick={onSave}
                disabled={loading}
                className="
        inline-flex
        items-center
        gap-2
        rounded-xl
        bg-gradient-to-r
        from-amber-500
        to-orange-500
        px-7
        py-3
        font-semibold
        text-black
        shadow-lg
        transition
        hover:scale-[1.02]
        disabled:cursor-not-allowed
        disabled:opacity-60
    "
            >

                {loading ? "Saving..." : "Save Changes"}

            </button>
        </motion.div>

    );

};

export default ProfileActions;