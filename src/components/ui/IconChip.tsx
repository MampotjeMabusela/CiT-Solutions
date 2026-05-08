import { LucideIcon } from "lucide-react";
import { clsx } from "clsx";

type IconChipProps = {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  className?: string;
  iconClassName?: string;
};

export function IconChip({
  icon: Icon,
  size = "md",
  className,
  iconClassName,
}: IconChipProps) {
  return (
    <span className={clsx("icon-chip", `icon-chip--${size}`, className)}>
      <Icon
        strokeWidth={2.2}
        className={clsx(
          size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5",
          "text-accent-cyan",
          iconClassName,
        )}
      />
    </span>
  );
}
