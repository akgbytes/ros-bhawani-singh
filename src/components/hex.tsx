import type { ComponentPropsWithoutRef } from "react";

/**
 * The ROS hexagon (narrow top, points at 64% height, wide base) as a block
 * you can colour with a `bg-*` class and size with width/height classes.
 */
export function Hex({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`hex ${className}`} {...props} />;
}
