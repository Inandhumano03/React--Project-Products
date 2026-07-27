import { Minus, Plus, Loader2 } from "lucide-react";

interface QuantitySelectorProps {

    quantity: number;

    loading?: boolean;

    min?: number;

    max?: number;

    onIncrease: () => void;

    onDecrease: () => void;

}

const QuantitySelector = ({
    quantity,
    loading = false,
    min = 1,
    max = 99,
    onIncrease,
    onDecrease,
}: QuantitySelectorProps) => {

    return (

        <div
            className="
                inline-flex
                items-center
                overflow-hidden
                rounded-xl
                border
                border-[#2B2622]
                bg-[#24201D]
            "
        >

            <button
                type="button"
                disabled={
                    loading ||
                    quantity <= min
                }
                onClick={() => {

                    console.log("MINUS CLICKED");

                    onDecrease();

                }}
                className="
        flex
        h-10
        w-10
        items-center
        justify-center
        transition
        hover:bg-[#312B27]
        disabled:cursor-not-allowed
        disabled:opacity-50
    "
            >
                <Minus size={16} />
            </button>

            <div
                className="
                    flex
                    h-10
                    w-12
                    items-center
                    justify-center
                    border-x
                    border-[#2B2622]
                    text-sm
                    font-semibold
                    text-white
                "
            >

                {loading ? (

                    <Loader2
                        size={16}
                        className="animate-spin"
                    />

                ) : (

                    quantity

                )}

            </div>
            <button
                type="button"
                disabled={
                    loading ||
                    quantity >= max
                }
                onClick={() => {

                    console.log("PLUS CLICKED");

                    onIncrease();

                }}
                className="
        flex
        h-10
        w-10
        items-center
        justify-center
        transition
        hover:bg-[#312B27]
        disabled:cursor-not-allowed
        disabled:opacity-50
    "
            >
                <Plus size={16} />
            </button>

        </div>

    );

};

export default QuantitySelector;