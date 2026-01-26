import React from "react";
import "../../styles/components/shared/Card.css";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined";
  padding?: "sm" | "md" | "lg";
  interactive?: boolean;
  children: React.ReactNode;
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
}

interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * card component
 * container for content with optional header, body, and footer sections
 * support multiple variants (default, elevated, outlined) and padding sizes (sm, md, lg)
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "default",
      padding = "md",
      interactive = false,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const cardClass = [
      "card",
      `card--${variant}`,
      `card--padding-${padding}`,
      interactive && "card--interactive",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={cardClass} {...props}>
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ title, subtitle, action, className = "", children, ...props }, ref) => {
    const headerClass = [
      "card__header",
      action && "card__header--with-action",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={headerClass} {...props}>
        {title || subtitle ? (
          <>
            <div className="card__header-content">
              {title && <h3 className="card__title">{title}</h3>}
              {subtitle && <p className="card__subtitle">{subtitle}</p>}
            </div>
            {action && <div className="card__action">{action}</div>}
          </>
        ) : (
          children
        )}
      </div>
    );
  },
);

CardHeader.displayName = "CardHeader";

export const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <div ref={ref} className={`card__body ${className}`.trim()} {...props}>
        {children}
      </div>
    );
  },
);

CardBody.displayName = "CardBody";

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className = "", children, ...props }, ref) => {
    return (
      <div ref={ref} className={`card__footer ${className}`.trim()} {...props}>
        {children}
      </div>
    );
  },
);

CardFooter.displayName = "CardFooter";
