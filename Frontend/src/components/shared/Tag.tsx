import React from "react";
import "../../styles/components/shared/Tag.css";

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  removable?: boolean;
  onRemove?: () => void;
  children: React.ReactNode;
}

/**
 * tag component
 * small label for categorizing content or status
 */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  (
    {
      variant = "default",
      size = "md",
      icon,
      removable = false,
      onRemove,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const tagClass = [
      "tag",
      `tag--${variant}`,
      `tag--${size}`,
      removable && "tag--removable",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span ref={ref} className={tagClass} {...props}>
        {icon && <span className="tag__icon">{icon}</span>}
        <span className="tag__text">{children}</span>
        {removable && (
          <button
            className="tag__remove"
            onClick={onRemove}
            aria-label={`Remove ${children}`}
            type="button"
          >
            ✕
          </button>
        )}
      </span>
    );
  },
);

Tag.displayName = "Tag";
