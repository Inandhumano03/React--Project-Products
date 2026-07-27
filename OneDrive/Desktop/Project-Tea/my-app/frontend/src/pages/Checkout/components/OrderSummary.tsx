import OrderItems from "./OrderItems";
import PriceBreakdown from "./PriceBreakdown";
import PlaceOrderButton from "./PlaceOrderButton";

import type {
    OrderItem,
    CheckoutSummary,
} from "../checkout.types";

interface OrderSummaryProps {

    items: OrderItem[];

    summary: CheckoutSummary;

    loading?: boolean;

    disabled?: boolean;

    onPlaceOrder?: () => void;

}

const OrderSummary = ({
    items,
    summary,
    loading = false,
    disabled = false,
    onPlaceOrder,
}: OrderSummaryProps) => {

    return (

        <aside
            className="
                flex
                flex-col
                gap-6
            "
        >

            {/* -------------------------------------------------------------- */}
            {/* Order Items                                                   */}
            {/* -------------------------------------------------------------- */}

            <OrderItems
                items={items}
            />

            {/* -------------------------------------------------------------- */}
            {/* Price Breakdown                                               */}
            {/* -------------------------------------------------------------- */}

            <PriceBreakdown
                summary={summary}
            />

            {/* -------------------------------------------------------------- */}
            {/* Place Order Button                                            */}
            {/* -------------------------------------------------------------- */}

            <PlaceOrderButton
                loading={loading}
                disabled={
                    disabled ||
                    items.length === 0
                }
                onClick={onPlaceOrder}
            />

        </aside>

    );

};

export default OrderSummary;