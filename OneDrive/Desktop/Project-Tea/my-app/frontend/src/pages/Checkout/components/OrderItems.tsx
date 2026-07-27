// import { motion } from "framer-motion";
// import {
//     Package,
//     Tag,
// } from "lucide-react";

// import { getImageView } from "../../../services/appwrite/image.service";

// import {
//     formatCurrency,
// } from "../checkout.utils";

// import type {
//     OrderItem,
// } from "../checkout.types";

// interface OrderItemsProps {

//     items: OrderItem[];

// }

// const OrderItems = ({
//     items,
// }: OrderItemsProps) => {
//     console.log("Checkout Items:", items);
//     return (

//         <section
//             className="
//                 rounded-3xl
//                 border
//                 border-white/10
//                 bg-[#111827]
//                 p-6
//             "
//         >

//             <div className="mb-6 flex items-center gap-3">

//                 <Package
//                     size={24}
//                     className="text-amber-400"
//                 />

//                 <div>

//                     <h2 className="text-xl font-bold text-white">
//                         Order Items
//                     </h2>

//                     <p className="text-sm text-zinc-400">
//                         {items.length} item(s)
//                     </p>

//                 </div>

//             </div>

//             <div className="space-y-5">

//                 {items.map((item) => {

//                     if (!item.product) {

//                         console.error("Missing product:", item);
//                         console.log("Items prop:", items);

//                         if (!Array.isArray(items)) {
//                             throw new Error("items is not an array");
//                         }

//                         return (
//                             <div
//                                 key={item.id}
//                                 className="rounded-xl border border-red-500 p-4 text-red-400"
//                             >
//                                 Product information is missing.
//                             </div>
//                         );

//                     }

//                     const imageUrl = "/images/product-placeholder.png";
//                     return (

//                         <motion.div
//                             key={item.id}
//                             initial={{
//                                 opacity: 0,
//                                 y: 15,
//                             }}
//                             animate={{
//                                 opacity: 1,
//                                 y: 0,
//                             }}
//                             className="
//                                 flex
//                                 items-center
//                                 gap-5
//                                 rounded-2xl
//                                 border
//                                 border-white/10
//                                 bg-[#1F2937]
//                                 p-4
//                             "
//                         >

//                             {/* Product Image */}

//                             <img
//                                 src={imageUrl}
//                                 alt={item.product.productName}
//                                 className="
//                                     h-24
//                                     w-24
//                                     rounded-2xl
//                                     object-cover
//                                 "
//                                 onError={(e) => {
//                                     e.currentTarget.src =
//                                         "/images/product-placeholder.png";
//                                 }}
//                             />

//                             {/* Product Details */}

//                             <div className="flex-1">

//                                 <h3
//                                     className="
//                                         text-lg
//                                         font-semibold
//                                         text-white
//                                     "
//                                 >
//                                     {item.product.productName}
//                                 </h3>

//                                 <div
//                                     className="
//                                         mt-2
//                                         flex
//                                         items-center
//                                         gap-2
//                                         text-sm
//                                         text-zinc-400
//                                     "
//                                 >

//                                     <Tag size={15} />

//                                     {item.product.category}

//                                 </div>

//                                 <div
//                                     className="
//                                         mt-3
//                                         flex
//                                         gap-6
//                                         text-sm
//                                     "
//                                 >

//                                     <span className="text-zinc-400">

//                                         Qty:

//                                         <span className="ml-2 text-white">

//                                             {item.quantity}

//                                         </span>

//                                     </span>

//                                     <span className="text-zinc-400">

//                                         Price:

//                                         <span className="ml-2 text-white">

//                                             {formatCurrency(
//                                                 item.product.price,
//                                             )}

//                                         </span>

//                                     </span>

//                                 </div>

//                             </div>

//                             {/* Total */}

//                             <div className="text-right">

//                                 <p className="text-sm text-zinc-400">

//                                     Total

//                                 </p>

//                                 <h3
//                                     className="
//                                         mt-2
//                                         text-xl
//                                         font-bold
//                                         text-amber-400
//                                     "
//                                 >

//                                     {formatCurrency(
//                                         item.totalPrice,
//                                     )}

//                                 </h3>

//                             </div>

//                         </motion.div>

//                     );

//                 })}

//             </div>

//         </section>

//     );

// };

// export default OrderItems;
import type { OrderItem } from "../checkout.types";

interface OrderItemsProps {
    items: OrderItem[];
}

const OrderItems = ({ items }: OrderItemsProps) => {

    console.log("Items:", items);

    return (
        <div className="rounded-xl border border-white/10 p-6 text-white">
            <h2>Order Items</h2>

         <div className="space-y-4">
    {items.map((item) => (
        <div
            key={item.id}
            className="rounded-xl border border-white/10 p-4"
        >
            <p className="text-white">
                {item.product.productName}
            </p>

            <p className="text-gray-400">
                {item.product.category}
            </p>

            <p className="text-green-400">
                Qty: {item.quantity}
            </p>

            <p className="text-yellow-400">
                Price: {item.product.price}
            </p>

            <p className="text-orange-400">
                Total: {item.totalPrice}
            </p>
        </div>
    ))}
</div>
        </div>
    );
};

export default OrderItems;