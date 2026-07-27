const ROWS = 5;

const CartLoading = () => {

    return (

        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-[#2B2622]
                bg-[#171412]
            "
        >

            {/* Header */}

            <div
                className="
                    grid
                    grid-cols-5
                    gap-6
                    border-b
                    border-[#2B2622]
                    bg-[#1E1A17]
                    px-6
                    py-4
                "
            >

                {Array.from({ length: 5 }).map((_, index) => (

                    <div
                        key={index}
                        className="
                            h-5
                            w-20
                            animate-pulse
                            rounded
                            bg-[#2B2622]
                        "
                    />

                ))}

            </div>

            {/* Body */}

            {Array.from({ length: ROWS }).map((_, row) => (

                <div
                    key={row}
                    className="
                        grid
                        grid-cols-5
                        items-center
                        gap-6
                        border-b
                        border-[#2B2622]
                        px-6
                        py-5
                        last:border-none
                    "
                >

                    {/* Product */}

                    <div
                        className="
                            flex
                            items-center
                            gap-4
                        "
                    >

                        <div
                            className="
                                h-20
                                w-20
                                animate-pulse
                                rounded-xl
                                bg-[#2B2622]
                            "
                        />

                        <div
                            className="
                                space-y-2
                            "
                        >

                            <div
                                className="
                                    h-4
                                    w-36
                                    animate-pulse
                                    rounded
                                    bg-[#2B2622]
                                "
                            />

                            <div
                                className="
                                    h-3
                                    w-24
                                    animate-pulse
                                    rounded
                                    bg-[#2B2622]
                                "
                            />

                            <div
                                className="
                                    h-3
                                    w-48
                                    animate-pulse
                                    rounded
                                    bg-[#2B2622]
                                "
                            />

                        </div>

                    </div>

                    {/* Price */}

                    <div
                        className="
                            mx-auto
                            h-4
                            w-16
                            animate-pulse
                            rounded
                            bg-[#2B2622]
                        "
                    />

                    {/* Quantity */}

                    <div
                        className="
                            mx-auto
                            h-10
                            w-14
                            animate-pulse
                            rounded-lg
                            bg-[#2B2622]
                        "
                    />

                    {/* Total */}

                    <div
                        className="
                            mx-auto
                            h-4
                            w-20
                            animate-pulse
                            rounded
                            bg-[#2B2622]
                        "
                    />

                    {/* Action */}

                    <div
                        className="
                            mx-auto
                            h-10
                            w-24
                            animate-pulse
                            rounded-lg
                            bg-[#2B2622]
                        "
                    />

                </div>

            ))}

        </div>

    );

};

export default CartLoading;