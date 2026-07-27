import type{
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from "react";

export interface ContainerProps<
  T extends ElementType = "div"
> {
  as?: T;
  children: ReactNode;
  className?: string;
}

export type PolymorphicContainerProps<
  T extends ElementType = "div"
> = ContainerProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps>;