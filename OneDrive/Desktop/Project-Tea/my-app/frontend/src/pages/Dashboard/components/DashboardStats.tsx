import { motion } from "framer-motion";

import StatsCard from "../../../components/dashboard/StatsCard";

import {
    DASHBOARD_STATS,
} from "../dashboard.utils";

const DashboardStats = () => {

    return (

        <section
            className="
                grid
                grid-cols-1
                gap-6
                md:grid-cols-2
                xl:grid-cols-4
            "
        >

            {DASHBOARD_STATS.map((stat, index) => {

                const Icon = stat.icon;

                return (

                    <motion.div
                        key={stat.title}
                        initial={{
                            opacity: 0,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.35,
                            delay: index * 0.1,
                        }}
                    >

                        <StatsCard
                            title={stat.title}
                            value={stat.value}
                            icon={
                                <Icon
                                    size={22}
                                    className={stat.color}
                                />
                            }
                            change={stat.change}
                            trend={stat.trend}
                        />

                    </motion.div>

                );

            })}

        </section>

    );

};

export default DashboardStats;