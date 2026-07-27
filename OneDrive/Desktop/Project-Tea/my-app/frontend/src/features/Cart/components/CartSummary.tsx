import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CartSummaryProps {

    subtotal: number;

    tax: number;

    shipping: number;

    total: number;

}

const CartSummary = ({
    subtotal,
    tax,
    shipping,
    total,
}: CartSummaryProps) => {

    const navigate = useNavigate();

    return (

        <aside
            className="
                sticky
                top-24
                rounded-2xl
                border
                border-[#2B2622]
                bg-[#171412]
                p-6
            "
        >

            <h2
                className="
                    mb-6
                    text-xl
                    font-bold
                    text-white
                "
            >
                Order Summary
            </h2>

            <div className="space-y-4">

                <div className="flex justify-between text-gray-300">

                    <span>Subtotal</span>

                    <span>
                        ₹{subtotal.toFixed(2)}
                    </span>

                </div>

                <div className="flex justify-between text-gray-300">

                    <span>Tax</span>

                    <span>
                        ₹{tax.toFixed(2)}
                    </span>

                </div>

                <div className="flex justify-between text-gray-300">

                    <span>Shipping</span>

                    <span>

                        {shipping === 0
                            ? "FREE"
                            : `₹${shipping.toFixed(2)}`}

                    </span>

                </div>

                <hr className="border-[#2B2622]" />

                <div
                    className="
                        flex
                        justify-between
                        text-lg
                        font-bold
                        text-white
                    "
                >

                    <span>Total</span>

                    <span>
                        ₹{total.toFixed(2)}
                    </span>

                </div>

            </div>

            <button

                onClick={() =>
                    navigate("/checkout")
                }

                className="
                    mt-8
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-amber-500
                    px-5
                    py-3
                    font-semibold
                    text-black
                    transition
                    hover:bg-amber-400
                "
            >

                Proceed to Checkout

                <ArrowRight size={18} />

            </button>

        </aside>

    );

};

export default CartSummary;