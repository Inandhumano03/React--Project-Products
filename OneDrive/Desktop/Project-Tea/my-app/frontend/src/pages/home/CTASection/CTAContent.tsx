import SectionTitle from "../../../components/common/SectionTitle";

import CTAActions from "./CTAActions";
import CTAStats from "./CTAStats";

import type{ CTAContentProps } from "./cta.types";

const CTAContent = ({
    content,
    buttons,
    stats,
}: CTAContentProps) => {
    return (
        <div
            className="
                flex
                flex-col
                justify-center
            "
        >
            {/* Section Header */}

            <SectionTitle
                badge={content.badge}
                title={content.title}
                subtitle={content.subtitle}
                align="left"
            />

            {/* CTA Buttons */}

            <CTAActions
                buttons={buttons}
            />

            {/* Statistics */}

            <CTAStats
                stats={stats}
            />
        </div>
    );
};

export default CTAContent;