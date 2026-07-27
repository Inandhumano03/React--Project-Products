import type { SectionTitleProps } from "./section-title.types";

const SectionTitle = ({
    title,
    subtitle,
    action,
}: SectionTitleProps) => {
    return (
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    {title}
                </h1>

                {subtitle && (
                    <p className="mt-2 text-sm text-gray-400">
                        {subtitle}
                    </p>
                )}
            </div>

            {action && (
                <div>
                    {action}
                </div>
            )}
        </div>
    );
};

export default SectionTitle;