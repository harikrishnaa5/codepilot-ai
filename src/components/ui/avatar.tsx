import * as React from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  initials: string;
  gradient?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizeClasses = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
} as const;

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, initials, gradient = "from-primary to-violet-600", size = "md", label, ...props }, ref) => (
    <div
      ref={ref}
      role="img"
      aria-label={label ?? initials}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white",
        sizeClasses[size],
        gradient,
        className,
      )}
      {...props}
    >
      {initials}
    </div>
  ),
);
Avatar.displayName = "Avatar";

export { Avatar };
