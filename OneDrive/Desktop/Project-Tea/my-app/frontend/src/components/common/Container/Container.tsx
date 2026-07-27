import type { ElementType } from "react";
import type { PolymorphicContainerProps } from "./container.types";

const Container = <T extends ElementType = "div">({
    as,
    children,
    className = "",
    ...props
}: PolymorphicContainerProps<T>) => {
    const Component = as || "div";

    return (
        <Component
            className={`
    mx-auto
    w-full
    max-w-[1600px]
    px-5
    sm:px-6
    lg:px-8
    ${className}
`}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Container;