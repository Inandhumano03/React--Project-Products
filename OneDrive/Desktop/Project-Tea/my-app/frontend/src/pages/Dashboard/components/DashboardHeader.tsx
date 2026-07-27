import {
    Bell,
    Search,
} from "lucide-react";

interface DashboardHeaderProps {
    title: string;
    subtitle: string;
}

const DashboardHeader = ({
    title,
    subtitle,
}: DashboardHeaderProps) => {

    return (

        <header
            className="
                flex
                flex-col
                gap-6
                lg:flex-row
                lg:items-center
                lg:justify-between
            "
        >

            {/* Left */}

            <div>

                <h1
                    className="
                        text-3xl
                        font-bold
                        text-white
                    "
                >
                    {title}
                </h1>

                <p
                    className="
                        mt-2
                        text-sm
                        text-gray-400
                    "
                >
                    {subtitle}
                </p>

            </div>

            {/* Right */}

            <div
                className="
                    flex
                    items-center
                    gap-4
                "
            >

                {/* Search */}

                <div
                    className="
                        flex
                        items-center
                        rounded-xl
                        border
                        border-[#2B2622]
                        bg-[#171412]
                        px-4
                        py-2
                    "
                >

                    <Search
                        size={18}
                        className="text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search..."
                        className="
                            ml-3
                            w-52
                            bg-transparent
                            text-sm
                            text-white
                            outline-none
                            placeholder:text-gray-500
                        "
                    />

                </div>

                {/* Notification */}

                <button
                    className="
                        relative
                        rounded-xl
                        border
                        border-[#2B2622]
                        bg-[#171412]
                        p-3
                        transition
                        hover:border-amber-500
                    "
                >

                    <Bell
                        size={20}
                        className="text-white"
                    />

                    <span
                        className="
                            absolute
                            right-2
                            top-2
                            h-2
                            w-2
                            rounded-full
                            bg-red-500
                        "
                    />

                </button>

                {/* Profile */}

                <button
                    className="
                        flex
                        items-center
                        gap-3
                        rounded-xl
                        border
                        border-[#2B2622]
                        bg-[#171412]
                        px-4
                        py-2
                        transition
                        hover:border-amber-500
                    "
                >

                    <div
                        className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-full
                            bg-amber-500
                            font-semibold
                            text-black
                        "
                    >
                        A
                    </div>

                    <div className="text-left">

                        <p
                            className="
                                text-sm
                                font-semibold
                                text-white
                            "
                        >
                            Admin
                        </p>

                        <p
                            className="
                                text-xs
                                text-gray-400
                            "
                        >
                            Administrator
                        </p>

                    </div>

                </button>

            </div>

        </header>

    );

};

export default DashboardHeader;