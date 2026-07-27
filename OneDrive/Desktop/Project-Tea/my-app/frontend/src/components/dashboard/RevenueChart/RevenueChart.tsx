import DashboardCard from "../DashboardCard";

import {
    LineChart,
    Line,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

import { REVENUE_DATA } from "./revenue-chart.utils";

const RevenueChart = () => {
    return (
        <DashboardCard
            title="Revenue Overview"
            subtitle="Monthly Revenue"
        >
            <div className="h-80">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <LineChart
                        data={REVENUE_DATA}
                    >

                        <CartesianGrid
                            stroke="#2B2622"
                            strokeDasharray="4 4"
                        />

                        <XAxis
                            dataKey="month"
                            stroke="#9CA3AF"
                        />

                        <YAxis
                            stroke="#9CA3AF"
                        />

                        <Tooltip
                            contentStyle={{
                                background: "#171412",
                                border: "1px solid #2B2622",
                                borderRadius: 12,
                            }}
                        />

                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#F59E0B"
                            strokeWidth={4}
                            dot={{
                                r: 5,
                            }}
                            activeDot={{
                                r: 8,
                            }}
                        />

                    </LineChart>

                </ResponsiveContainer>

            </div>
        </DashboardCard>
    );
};

export default RevenueChart;