import { motion } from "framer-motion";
import {
    CreditCard,
    Loader2,
} from "lucide-react";

interface PlaceOrderButtonProps {

    loading?: boolean;

    disabled?: boolean;

    onClick?: () => void;

}

const PlaceOrderButton = ({
    loading = false,
    disabled = false,
    onClick,
}: PlaceOrderButtonProps) => {

    return (

        <motion.button

            whileHover={{
                scale: disabled ? 1 : 1.02,
            }}

            whileTap={{
                scale: disabled ? 1 : 0.98,
            }}

            type="button"

            disabled={loading || disabled}

            onClick={onClick}

            className={`
                flex
                w-full
                items-center
                justify-center
                gap-3
                rounded-2xl
                py-4
                text-lg
                font-semibold
                transition-all
                duration-300

                ${
                    loading || disabled
                        ? "cursor-not-allowed bg-zinc-700 text-zinc-400"
                        : `
                            bg-gradient-to-r
                            from-amber-500
                            to-orange-500
                            text-black
                            hover:shadow-xl
                            hover:shadow-amber-500/30
                          `
                }
            `}
        >

            {loading ? (

                <>
                    <Loader2
                        size={20}
                        className="animate-spin"
                    />

                    Processing Order...
                </>

            ) : (

                <>
                    <CreditCard size={20} />

                    Place Order
                </>

            )}

        </motion.button>

    );

};

export default PlaceOrderButton;