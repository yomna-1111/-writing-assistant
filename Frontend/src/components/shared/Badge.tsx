import React from "react";
import "../../styles/components/shared/Badge.css";

type BadgeVariant = "info" | "success" | "warning" | "error" | "default";
type BadgeSize = "sm" | "md" | "lg";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

/**
 * badge component
 * status indicators and labels
 */

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  size = "md",
  className = " ",
}) => {
  const badgeClass = ["badge", `badge--${variant}`, `badge--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return <span className={badgeClass}>{children}</span>;
};
