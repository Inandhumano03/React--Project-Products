import type{ ReactNode } from "react";

interface ProductToolbarProps {
    children: ReactNode;
}

const ProductToolbar = ({
    children,
}: ProductToolbarProps) => {
    return (
        <div
            className="
                flex
                flex-col
                gap-4

                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-5
                backdrop-blur-xl

                lg:flex-row
                lg:items-center
                lg:justify-between
            "
        >
            {children}
        </div>
    );
};

export default ProductToolbar;