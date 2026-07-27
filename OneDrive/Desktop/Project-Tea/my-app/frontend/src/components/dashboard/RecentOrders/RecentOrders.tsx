import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    Search,
    ArrowUpDown,
    Filter,
    ExternalLink,
} from "lucide-react";

import DashboardCard from "../DashboardCard";
import OrderRow from "./OrderRow";

import {
    RECENT_ORDERS,
} from "./recent-orders.utils";

import type{
    OrderStatus,
    // RecentOrder,
    RecentOrdersProps,
} from "./recent-orders.types";

const RecentOrders = ({
    orders = RECENT_ORDERS,
}: Partial<RecentOrdersProps>) => {

    /* -----------------------------
        State
    ------------------------------ */

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState<OrderStatus | "All">("All");

    const [sortBy, setSortBy] =
        useState<"latest" | "amount">(
            "latest"
        );

    const [loading] =
        useState(false);

    /* -----------------------------
        Filter + Sort
    ------------------------------ */

    const filteredOrders =
        useMemo(() => {

            let data = [...orders];

            /* Search */

            if (search.trim()) {

                const keyword =
                    search.toLowerCase();

                data = data.filter((order) =>
                    order.orderId
                        .toLowerCase()
                        .includes(keyword) ||

                    order.customer.name
                        .toLowerCase()
                        .includes(keyword) ||

                    order.customer.email
                        .toLowerCase()
                        .includes(keyword)
                );

            }

            /* Status Filter */

            if (statusFilter !== "All") {

                data = data.filter(
                    (order) =>
                        order.status ===
                        statusFilter
                );

            }

            /* Sorting */

            if (sortBy === "amount") {

                data.sort(
                    (a, b) =>
                        b.total - a.total
                );

            } else {

                data.sort(
                    (a, b) =>
                        b.id - a.id
                );

            }

            return data;

        }, [
            orders,
            search,
            statusFilter,
            sortBy,
        ]);

    return (

        <DashboardCard
            title="Recent Orders"
            subtitle="Latest customer purchases"
            action={
                <Link
                    to="/dashboard/orders"
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-lg
                        border
                        border-[#2B2622]
                        px-4
                        py-2
                        text-sm
                        text-white
                        transition-all
                        hover:border-amber-500
                    "
                >
                    View All

                    <ExternalLink
                        size={16}
                    />
                </Link>
            }
        >

            {/* Toolbar */}

            <div
                className="
                    mb-6
                    flex
                    flex-col
                    gap-4
                    lg:flex-row
                    lg:items-center
                    lg:justify-between
                "
            >

                {/* Search */}

                <div
                    className="
                        relative
                        w-full
                        lg:max-w-md
                    "
                >

                    <Search
                        size={18}
                        className="
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            text-gray-500
                        "
                    />

                    <input
                        type="text"
                        placeholder="Search orders..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="
                            w-full
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            py-3
                            pl-10
                            pr-4
                            text-white
                            outline-none
                            transition-all
                            focus:border-amber-500
                        "
                    />

                </div>

                {/* Filters */}

                <div
                    className="
                        flex
                        flex-wrap
                        gap-3
                    "
                >

                    {/* Status */}

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                        "
                    >

                        <Filter
                            size={18}
                            className="text-gray-400"
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) =>
                                setStatusFilter(
                                    e.target
                                        .value as
                                        OrderStatus | "All"
                                )
                            }
                            className="
                                rounded-lg
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                px-3
                                py-2
                                text-white
                            "
                        >

                            <option>
                                All
                            </option>

                            <option>
                                Pending
                            </option>

                            <option>
                                Processing
                            </option>

                            <option>
                                Completed
                            </option>

                            <option>
                                Cancelled
                            </option>

                        </select>

                    </div>

                    {/* Sort */}

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                        "
                    >

                        <ArrowUpDown
                            size={18}
                            className="text-gray-400"
                        />

                        <select
                            value={sortBy}
                            onChange={(e) =>
                                setSortBy(
                                    e.target
                                        .value as
                                        "latest" | "amount"
                                )
                            }
                            className="
                                rounded-lg
                                border
                                border-[#2B2622]
                                bg-[#1B1715]
                                px-3
                                py-2
                                text-white
                            "
                        >

                            <option value="latest">
                                Latest
                            </option>

                            <option value="amount">
                                Highest Amount
                            </option>

                        </select>

                    </div>

                </div>

            </div>

            {/* Table and states continue in Part 3B */}

                        {/* Desktop Table */}

            <div className="hidden overflow-x-auto lg:block">

                <table className="min-w-full">

                    <thead>

                        <tr className="border-b border-[#2B2622]">

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Order
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Customer
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Items
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Total
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Order Status
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Payment
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Date
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan={8}
                                    className="py-16 text-center text-gray-400"
                                >
                                    Loading recent orders...
                                </td>

                            </tr>

                        ) : filteredOrders.length === 0 ? (

                            <tr>

                                <td
                                    colSpan={8}
                                    className="py-16 text-center"
                                >

                                    <div className="space-y-2">

                                        <h3 className="text-lg font-semibold text-white">
                                            No Orders Found
                                        </h3>

                                        <p className="text-gray-400">
                                            Try changing the search or filter.
                                        </p>

                                    </div>

                                </td>

                            </tr>

                        ) : (

                            filteredOrders.map((order) => (

                                <OrderRow
                                    key={order.id}
                                    order={order}
                                    onView={(order) =>
                                        console.log(
                                            "View",
                                            order
                                        )
                                    }
                                    onEdit={(order) =>
                                        console.log(
                                            "Edit",
                                            order
                                        )
                                    }
                                    onDelete={(order) =>
                                        console.log(
                                            "Delete",
                                            order
                                        )
                                    }
                                />

                            ))

                        )}

                    </tbody>

                </table>

            </div>

            {/* Mobile Layout */}

            <div className="space-y-4 lg:hidden">

                {loading ? (

                    <div className="rounded-xl border border-[#2B2622] bg-[#1B1715] p-6 text-center text-gray-400">
                        Loading recent orders...
                    </div>

                ) : filteredOrders.length === 0 ? (

                    <div className="rounded-xl border border-[#2B2622] bg-[#1B1715] p-6 text-center">

                        <h3 className="text-lg font-semibold text-white">
                            No Orders Found
                        </h3>

                        <p className="mt-2 text-gray-400">
                            Try another search or filter.
                        </p>

                    </div>

                ) : (

                    filteredOrders.map((order) => (

                        <div
                            key={order.id}
                            className="rounded-xl border border-[#2B2622] bg-[#1B1715] p-5"
                        >

                            <div className="flex items-center gap-4">

                                <img
                                    src={order.customer.avatar}
                                    alt={order.customer.name}
                                    className="h-12 w-12 rounded-full object-cover"
                                />

                                <div className="flex-1">

                                    <h3 className="font-semibold text-white">
                                        {order.customer.name}
                                    </h3>

                                    <p className="text-sm text-gray-400">
                                        {order.orderId}
                                    </p>

                                </div>

                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-4 text-sm">

                                <div>

                                    <p className="text-gray-500">
                                        Amount
                                    </p>

                                    <p className="mt-1 font-semibold text-white">
                                        ₹
                                        {order.total.toLocaleString()}
                                    </p>

                                </div>

                                <div>

                                    <p className="text-gray-500">
                                        Items
                                    </p>

                                    <p className="mt-1 font-semibold text-white">
                                        {order.items}
                                    </p>

                                </div>

                                <div>

                                    <p className="text-gray-500">
                                        Status
                                    </p>

                                    <p className="mt-1 text-amber-400">
                                        {order.status}
                                    </p>

                                </div>

                                <div>

                                    <p className="text-gray-500">
                                        Payment
                                    </p>

                                    <p className="mt-1 text-emerald-400">
                                        {order.paymentStatus}
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </DashboardCard>
    );
};

export default RecentOrders;