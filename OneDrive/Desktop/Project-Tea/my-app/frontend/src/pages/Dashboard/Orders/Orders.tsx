import { useMemo, useState } from "react";
import {
    ShoppingBag,
    Clock3,
    CheckCircle2,
    IndianRupee,
} from "lucide-react";
import DashboardCard from "../../../components/dashboard/DashboardCard";
import StatsCard from "../../../components/dashboard/StatsCard";
import SectionTitle from "../../../components/dashboard/SectionTitle";

import OrderTable from "./OrderTable";
import OrderDetailsDrawer from "./OrderDetailsDrawer";
import UpdateOrderStatusModal from "./UpdateOrderStatusModal";

import type { Order } from "./orders.types";
import { ORDERS } from "./orders.utils";

const Orders = () => {

    const [orders, setOrders] =
        useState<Order[]>(ORDERS);

    const [selectedOrder, setSelectedOrder] =
        useState<Order | null>(null);

    const [drawerOpen, setDrawerOpen] =
        useState(false);

    const [statusModalOpen, setStatusModalOpen] =
        useState(false);

    /* -------------------------------------------------------------------------- */
    /*                                  Statistics                                */
    /* -------------------------------------------------------------------------- */

    const stats = useMemo(() => {

        const totalOrders = orders.length;

        const pendingOrders =
            orders.filter(
                (order) => order.status === "Pending"
            ).length;

        const completedOrders =
            orders.filter(
                (order) => order.status === "Completed"
            ).length;

        const totalRevenue =
            orders.reduce(
                (sum, order) => sum + order.total,
                0
            );

        return {
            totalOrders,
            pendingOrders,
            completedOrders,
            totalRevenue,
        };

    }, [orders]);

    /* -------------------------------------------------------------------------- */
    /*                                  Handlers                                  */
    /* -------------------------------------------------------------------------- */

    const handleViewOrder = (
        order: Order
    ) => {

        setSelectedOrder(order);

        setDrawerOpen(true);

    };

    const handleUpdateOrder = (
        order: Order
    ) => {

        setSelectedOrder(order);

        setStatusModalOpen(true);

    };

    const handleStatusSubmit = (
        status: Order["status"]
    ) => {

        if (!selectedOrder) return;

        setOrders((previous) =>
            previous.map((order) =>
                order.id === selectedOrder.id
                    ? {
                        ...order,
                        status,
                    }
                    : order
            )
        );

        setStatusModalOpen(false);

        setSelectedOrder(null);

    };

    return (

        <div className="space-y-8">

            <SectionTitle
                title="Orders"
                subtitle="Track and manage customer orders."
            />

            {/* Statistics */}

            <div
                className="
                    grid
                    gap-6
                    sm:grid-cols-2
                    xl:grid-cols-4
                "
            >

                <StatsCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={<ShoppingBag size={22} />}
                />

                <StatsCard
                    title="Pending"
                    value={stats.pendingOrders}
                    icon={<Clock3 size={22} />}
                />

                <StatsCard
                    title="Completed"
                    value={stats.completedOrders}
                    icon={<CheckCircle2 size={22} />}
                />

                <StatsCard
                    title="Revenue"
                    value={`₹${stats.totalRevenue}`}
                    icon={<IndianRupee size={22} />}
                />

            </div>

            {/* Orders Table */}

            <DashboardCard
                title="Orders"
                subtitle="Manage customer orders"
            >

                <OrderTable
                    orders={orders}
                    onView={handleViewOrder}
                    onUpdateStatus={
                        handleUpdateOrder
                    }
                />

            </DashboardCard>

            {/* Details Drawer */}

            <OrderDetailsDrawer
                open={drawerOpen}
                order={selectedOrder}
                onClose={() => {

                    setDrawerOpen(false);

                    setSelectedOrder(null);

                }}
            />

            {/* Status Modal */}

            <UpdateOrderStatusModal
                open={statusModalOpen}
                order={selectedOrder}
                onClose={() => {

                    setStatusModalOpen(false);

                    setSelectedOrder(null);

                }}
                onSubmit={handleStatusSubmit}
            />

        </div>

    );

};

export default Orders;