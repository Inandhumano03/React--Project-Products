import { useMemo, useState } from "react";
import {
    Package,
    AlertTriangle,
    CircleX,
    IndianRupee,
} from "lucide-react";

import DashboardCard from "../../../components/dashboard/DashboardCard";
import SectionTitle from "../../../components/dashboard/SectionTitle";
import StatsCard from "../../../components/dashboard/StatsCard";

import InventoryTable from "./InventoryTable";
import LowStockDrawer from "./LowStockDrawer";
import StockAdjustmentModal from "./StockAdjustmentModal";

import type{
    InventoryItem,
} from "./inventory.types";

import {
    INVENTORY,
    getStockStatus,
} from "./inventory.utils";

const Inventory = () => {

    const [inventory, setInventory] =
        useState<InventoryItem[]>(INVENTORY);

    const [selectedItem, setSelectedItem] =
        useState<InventoryItem | null>(null);

    const [drawerOpen, setDrawerOpen] =
        useState(false);

    const [adjustModalOpen, setAdjustModalOpen] =
        useState(false);

    /* -------------------------------------------------------------------------- */
    /*                                  Statistics                                */
    /* -------------------------------------------------------------------------- */

    const stats = useMemo(() => {

        const totalProducts =
            inventory.length;

        const lowStock =
            inventory.filter(
                (item) =>
                    item.status ===
                    "Low Stock"
            ).length;

        const outOfStock =
            inventory.filter(
                (item) =>
                    item.status ===
                    "Out of Stock"
            ).length;

        const inventoryValue =
            inventory.reduce(
                (total, item) =>
                    total +
                    item.stock *
                        item.unitPrice,
                0
            );

        return {
            totalProducts,
            lowStock,
            outOfStock,
            inventoryValue,
        };

    }, [inventory]);

    /* -------------------------------------------------------------------------- */
    /*                                  Handlers                                  */
    /* -------------------------------------------------------------------------- */

    const handleView = (
        item: InventoryItem
    ) => {

        setSelectedItem(item);

        setDrawerOpen(true);

    };

    const handleAdjustStock = (
        item: InventoryItem
    ) => {

        setSelectedItem(item);

        setAdjustModalOpen(true);

    };

    const handleStockUpdate = (
        quantity: number
    ) => {

        if (!selectedItem) return;

        setInventory((previous) =>
            previous.map((item) => {

                if (
                    item.id !==
                    selectedItem.id
                ) {
                    return item;
                }

                return {
                    ...item,
                    stock: quantity,
                    status:
                        getStockStatus(
                            quantity,
                            item.minStock
                        ),
                    lastUpdated:
                        new Date()
                            .toISOString()
                            .split("T")[0],
                };

            })
        );

        setAdjustModalOpen(false);

        setSelectedItem(null);

    };

    return (

        <div className="space-y-8">

            <SectionTitle
                title="Inventory"
                subtitle="Monitor and manage product inventory."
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
                    title="Products"
                    value={stats.totalProducts}
                    icon={<Package size={22} />}
                />

                <StatsCard
                    title="Low Stock"
                    value={stats.lowStock}
                    icon={
                        <AlertTriangle
                            size={22}
                        />
                    }
                />

                <StatsCard
                    title="Out of Stock"
                    value={stats.outOfStock}
                    icon={<CircleX size={22} />}
                />

                <StatsCard
                    title="Inventory Value"
                    value={`₹${stats.inventoryValue}`}
                    icon={
                        <IndianRupee
                            size={22}
                        />
                    }
                />

            </div>

            {/* Inventory Table */}

            <DashboardCard
                title="Inventory"
                subtitle="Manage product stock"
            >

                <InventoryTable
                    inventory={inventory}
                    onView={handleView}
                    onAdjustStock={
                        handleAdjustStock
                    }
                />

            </DashboardCard>

            {/* Details Drawer */}

            <LowStockDrawer
                open={drawerOpen}
                item={selectedItem}
                onClose={() => {

                    setDrawerOpen(false);

                    setSelectedItem(null);

                }}
            />

            {/* Stock Modal */}

            <StockAdjustmentModal
                open={adjustModalOpen}
                item={selectedItem}
                onClose={() => {

                    setAdjustModalOpen(false);

                    setSelectedItem(null);

                }}
                onSubmit={
                    handleStockUpdate
                }
            />

        </div>

    );

};

export default Inventory;