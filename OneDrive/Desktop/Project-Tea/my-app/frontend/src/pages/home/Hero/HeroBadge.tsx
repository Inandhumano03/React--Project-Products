import { Sparkles } from "lucide-react";
import type { HeroBadgeProps } from "./hero.types";

const HeroBadge = ({ children }: HeroBadgeProps) => {
    return (
        <div
            className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-amber-500/20
                bg-amber-500/10
                px-5
                py-2
                text-sm
                font-medium
                text-amber-400
                backdrop-blur-md
            "
        >
            <Sparkles size={16} />

            {children}
        </div>
    );
};

export default HeroBadge;