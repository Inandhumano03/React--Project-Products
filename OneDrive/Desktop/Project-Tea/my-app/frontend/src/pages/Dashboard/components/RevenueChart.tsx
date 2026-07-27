import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import DashboardCard from "../../../components/dashboard/DashboardCard";

import {
    REVENUE_DATA,
} from "../dashboard.utils";

const RevenueChart = () => {

    const totalRevenue = REVENUE_DATA.reduce(
        (sum, item) => sum + item.revenue,
        0
    );

    return (

        <DashboardCard
            title="Revenue Overview"
            subtitle={`Total Revenue : $${totalRevenue.toLocaleString()}`}
        >

            <div className="h-80">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <AreaChart
                        data={REVENUE_DATA}
                    >

                        <defs>

                            <linearGradient
                                id="revenueGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >

                                <stop
                                    offset="0%"
                                    stopColor="#F59E0B"
                                    stopOpacity={0.45}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#F59E0B"
                                    stopOpacity={0.02}
                                />

                            </linearGradient>

                        </defs>

                        <CartesianGrid
                            stroke="#2B2622"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            tick={{
                                fill: "#9CA3AF",
                                fontSize: 12,
                            }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis
                            tick={{
                                fill: "#9CA3AF",
                                fontSize: 12,
                            }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) =>
                                `$${value / 1000}k`
                            }
                        />

                        <Tooltip
                            cursor={{
                                stroke: "#F59E0B",
                                strokeDasharray: "4 4",
                            }}
                            contentStyle={{
                                background: "#171412",
                                border: "1px solid #2B2622",
                                borderRadius: "12px",
                                color: "#fff",
                            }}
                            formatter={(value) => {

                                const amount =
                                    typeof value === "number"
                                        ? value
                                        : Number(value ?? 0);

                                return [
                                    `$${amount.toLocaleString()}`,
                                    "Revenue",
                                ];

                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            fill="url(#revenueGradient)"
                        />

                    </AreaChart>

                </ResponsiveContainer>

            </div>

        </DashboardCard>

    );

};

export default RevenueChart;