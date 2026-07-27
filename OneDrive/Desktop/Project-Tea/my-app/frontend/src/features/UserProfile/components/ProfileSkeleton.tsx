import { motion } from "framer-motion";

const SkeletonBlock = ({
    className = "",
}: {
    className?: string;
}) => (

    <div
        className={`
            animate-pulse
            rounded-xl
            bg-white/10
            ${className}
        `}
    />

);

const ProfileSkeleton = () => {

    return (

        <motion.section

            initial={{
                opacity: 0,
            }}

            animate={{
                opacity: 1,
            }}

            transition={{
                duration: 0.3,
            }}

            className="
                relative
                min-h-screen
                overflow-hidden
                bg-gradient-to-br
                from-[#100E0C]
                via-[#171310]
                to-[#0B0908]
                px-8
                py-10
            "
        >

            {/* Top Glow */}

            <div
                className="
                    absolute
                    -left-44
                    -top-44
                    h-[420px]
                    w-[420px]
                    rounded-full
                    bg-amber-500/10
                    blur-[150px]
                "
            />

            {/* Bottom Glow */}

            <div
                className="
                    absolute
                    -bottom-44
                    -right-44
                    h-[450px]
                    w-[450px]
                    rounded-full
                    bg-orange-500/10
                    blur-[170px]
                "
            />

            <div
                className="
                    relative
                    z-10
                    mx-auto
                    max-w-7xl
                    space-y-8
                "
            >

                {/* Header */}

                <div className="space-y-4">

                    <SkeletonBlock className="h-8 w-36 rounded-full" />

                    <SkeletonBlock className="h-12 w-80" />

                    <SkeletonBlock className="h-5 w-[520px]" />

                </div>

                {/* Main Content */}

                <div
                    className="
                        grid
                        gap-8
                        lg:grid-cols-[350px_1fr]
                    "
                >

                    {/* Left Card */}

                    <div
                        className="
                            rounded-3xl
                            border
                            border-white/10
                            bg-white/5
                            p-8
                            backdrop-blur-xl
                        "
                    >

                        <div
                            className="
                                flex
                                flex-col
                                items-center
                            "
                        >

                            <SkeletonBlock
                                className="
                                    h-44
                                    w-44
                                    rounded-full
                                "
                            />

                            <SkeletonBlock
                                className="
                                    mt-6
                                    h-8
                                    w-52
                                "
                            />

                            <SkeletonBlock
                                className="
                                    mt-3
                                    h-5
                                    w-60
                                "
                            />

                            <div
                                className="
                                    mt-8
                                    w-full
                                    space-y-5
                                "
                            >

                                <SkeletonBlock className="h-12 w-full" />

                                <SkeletonBlock className="h-12 w-full" />

                                <SkeletonBlock className="h-12 w-full" />

                            </div>

                        </div>

                    </div>

                    {/* Right Side */}

                    <div className="space-y-8">

                        {/* Personal Information */}

                        <div
                            className="
                                rounded-3xl
                                border
                                border-white/10
                                bg-white/5
                                p-8
                                backdrop-blur-xl
                            "
                        >

                            <SkeletonBlock className="mb-8 h-8 w-72" />

                            <div
                                className="
                                    grid
                                    gap-6
                                    md:grid-cols-2
                                "
                            >

                                {Array.from({
                                    length: 6,
                                }).map((_, index) => (

                                    <div
                                        key={index}
                                        className="space-y-3"
                                    >

                                        <SkeletonBlock className="h-4 w-28" />

                                        <SkeletonBlock className="h-12 w-full" />

                                    </div>

                                ))}

                            </div>

                            <div className="mt-6">

                                <SkeletonBlock className="h-32 w-full" />

                            </div>

                        </div>

                        {/* Account Information */}

                        <div
                            className="
                                rounded-3xl
                                border
                                border-white/10
                                bg-white/5
                                p-8
                                backdrop-blur-xl
                            "
                        >

                            <SkeletonBlock className="mb-8 h-8 w-64" />

                            <div
                                className="
                                    grid
                                    gap-5
                                    md:grid-cols-2
                                "
                            >

                                {Array.from({
                                    length: 6,
                                }).map((_, index) => (

                                    <SkeletonBlock
                                        key={index}
                                        className="
                                            h-24
                                            w-full
                                        "
                                    />

                                ))}

                            </div>

                        </div>

                        {/* Buttons */}

                        <div
                            className="
                                flex
                                justify-end
                                gap-4
                            "
                        >

                            <SkeletonBlock className="h-12 w-36 rounded-xl" />

                            <SkeletonBlock className="h-12 w-44 rounded-xl" />

                        </div>

                    </div>

                </div>

            </div>

        </motion.section>

    );

};

export default ProfileSkeleton;