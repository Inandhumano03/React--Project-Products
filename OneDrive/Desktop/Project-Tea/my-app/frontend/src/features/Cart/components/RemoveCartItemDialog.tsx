import { useState } from "react";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";

interface RemoveCartItemDialogProps {

    productName: string;

    onConfirm: () => Promise<void> | void;

}

const RemoveCartItemDialog = ({
    productName,
    onConfirm,
}: RemoveCartItemDialogProps) => {

    const [open, setOpen] = useState(false);

    const [loading, setLoading] = useState(false);

    const handleConfirm = async () => {

        try {

            setLoading(true);

            await onConfirm();

            setOpen(false);

        } finally {

            setLoading(false);

        }

    };

    return (

        <>

            <button
                type="button"
                onClick={() => setOpen(true)}
                className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-lg
                    border
                    border-red-700
                    px-3
                    py-2
                    text-red-400
                    transition
                    hover:bg-red-900/20
                "
            >
                <Trash2 size={18} />

                Remove

            </button>

            {open && (

                <div
                    className="
                        fixed
                        inset-0
                        z-50
                        flex
                        items-center
                        justify-center
                        bg-black/60
                        backdrop-blur-sm
                    "
                >

                    <div
                        className="
                            w-full
                            max-w-md
                            rounded-2xl
                            border
                            border-[#2B2622]
                            bg-[#171412]
                            p-6
                        "
                    >

                        <div
                            className="
                                mb-5
                                flex
                                items-center
                                gap-3
                            "
                        >

                            <AlertTriangle
                                className="text-red-500"
                            />

                            <h2
                                className="
                                    text-lg
                                    font-bold
                                    text-white
                                "
                            >
                                Remove Item
                            </h2>

                        </div>

                        <p
                            className="
                                text-gray-400
                            "
                        >
                            Are you sure you want to remove
                            <span className="font-semibold text-white">
                                {" "}
                                {productName}
                            </span>
                            {" "}from your cart?
                        </p>

                        <div
                            className="
                                mt-8
                                flex
                                justify-end
                                gap-3
                            "
                        >

                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => setOpen(false)}
                                className="
                                    rounded-lg
                                    border
                                    border-[#2B2622]
                                    px-5
                                    py-2
                                    text-white
                                "
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={loading}
                                onClick={handleConfirm}
                                className="
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-lg
                                    bg-red-600
                                    px-5
                                    py-2
                                    font-semibold
                                    text-white
                                    hover:bg-red-500
                                    disabled:opacity-60
                                "
                            >

                                {loading ? (

                                    <Loader2
                                        size={18}
                                        className="animate-spin"
                                    />

                                ) : (

                                    <Trash2 size={18} />

                                )}

                                Remove

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </>

    );

};

export default RemoveCartItemDialog;