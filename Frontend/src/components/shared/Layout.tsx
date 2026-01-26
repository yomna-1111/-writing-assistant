import React, { type ReactNode, forwardRef } from "react";
import "../../../styles/components/shared/Layout.css";

// layout component
interface LayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "sidebar" | "centered" | "full-width";
  sidebarPosition?: "left" | "right";
  sidebarCollapsed?: boolean;
}

export const Layout = forwardRef<HTMLDivElement, LayoutProps>(
  (
    {
      children,
      variant = "default",
      sidebarPosition = "left",
      sidebarCollapsed = false,
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={`layout layout--${variant} ${
          sidebarCollapsed ? "layout--sidebar-collapsed" : ""
        } layout--sidebar-${sidebarPosition} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Layout.displayName = "Layout";

// layout header
interface LayoutHeaderProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode;
  sticky?: boolean;
  shadow?: boolean;
  height?: "sm" | "md" | "lg";
}

export const LayoutHeader = forwardRef<HTMLElement, LayoutHeaderProps>(
  (
    {
      children,
      sticky = true,
      shadow = true,
      height = "md",
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <header
        ref={ref}
        className={`layout__header layout__header--${height} ${
          sticky ? "layout__header--sticky" : ""
        } ${shadow ? "layout__header--shadow" : ""} ${className}`}
        {...props}
      >
        <div className="layout__header-content">{children}</div>
      </header>
    );
  },
);

LayoutHeader.displayName = "LayoutHeader";

// layout header section
interface LayoutHeaderSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  align?: "left" | "center" | "right";
}

export const LayoutHeaderSection = forwardRef<
  HTMLDivElement,
  LayoutHeaderSectionProps
>(({ children, align = "left", className = "", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`layout__header-section layout__header-section--${align} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

LayoutHeaderSection.displayName = "LayoutHeaderSection";

// layout sidebar
interface LayoutSidebarProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode;
  width?: "sm" | "md" | "lg";
  sticky?: boolean;
}

export const LayoutSidebar = forwardRef<HTMLElement, LayoutSidebarProps>(
  (
    { children, width = "md", sticky = true, className = "", ...props },
    ref,
  ) => {
    return (
      <aside
        ref={ref}
        className={`layout__sidebar layout__sidebar--${width} ${
          sticky ? "layout__sidebar--sticky" : ""
        } ${className}`}
        {...props}
      >
        <nav className="layout__sidebar-content">{children}</nav>
      </aside>
    );
  },
);

LayoutSidebar.displayName = "LayoutSidebar";

// layout sidebar nav
interface LayoutSidebarNavProps extends React.HTMLAttributes<HTMLUListElement> {
  children: ReactNode;
}

export const LayoutSidebarNav = forwardRef<
  HTMLUListElement,
  LayoutSidebarNavProps
>(({ children, className = "", ...props }, ref) => {
  return (
    <ul ref={ref} className={`layout__sidebar-nav ${className}`} {...props}>
      {children}
    </ul>
  );
});

LayoutSidebarNav.displayName = "LayoutSidebarNav";

// layout sidebar nav item
interface LayoutSidebarNavItemProps extends React.HTMLAttributes<HTMLLIElement> {
  children: ReactNode;
  active?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  badge?: ReactNode;
  href?: string;
}

export const LayoutSidebarNavItem = forwardRef<
  HTMLLIElement,
  LayoutSidebarNavItemProps
>(
  (
    {
      children,
      active = false,
      disabled = false,
      icon,
      badge,
      href,
      className = "",
      ...props
    },
    ref,
  ) => {
    const content = (
      <span className="layout__sidebar-nav-item-content">
        {icon && <span className="layout__sidebar-nav-item-icon">{icon}</span>}
        <span className="layout__sidebar-nav-item-label">{children}</span>
        {badge && (
          <span className="layout__sidebar-nav-item-badge">{badge}</span>
        )}
      </span>
    );

    return (
      <li
        ref={ref}
        className={`layout__sidebar-nav-item ${
          active ? "layout__sidebar-nav-item--active" : ""
        } ${disabled ? "layout__sidebar-nav-item--disabled" : ""} ${className}`}
        {...props}
      >
        {href ? (
          <a href={href}>{content}</a>
        ) : (
          <button type="button">{content}</button>
        )}
      </li>
    );
  },
);

LayoutSidebarNavItem.displayName = "LayoutSidebarNavItem";

// layout main
interface LayoutMainProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
}

export const LayoutMain = forwardRef<HTMLElement, LayoutMainProps>(
  ({ children, padding = "md", className = "", ...props }, ref) => {
    return (
      <main
        ref={ref}
        className={`layout__main layout__main--padding-${padding} ${className}`}
        {...props}
      >
        <div className="layout__main-content">{children}</div>
      </main>
    );
  },
);

LayoutMain.displayName = "LayoutMain";

// layout container
interface LayoutContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}

export const LayoutContainer = forwardRef<HTMLDivElement, LayoutContainerProps>(
  ({ children, maxWidth = "lg", className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`layout__container layout__container--${maxWidth} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

LayoutContainer.displayName = "LayoutContainer";

// layout grid
interface LayoutGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: "sm" | "md" | "lg";
}

export const LayoutGrid = forwardRef<HTMLDivElement, LayoutGridProps>(
  ({ children, columns = 12, gap = "md", className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`layout__grid layout__grid--cols-${columns} layout__grid--gap-${gap} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

LayoutGrid.displayName = "LayoutGrid";

// layout grid item
interface LayoutGridItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  colSpan?: 1 | 2 | 3 | 4 | 6 | 12;
  rowSpan?: 1 | 2 | 3 | 4;
}

export const LayoutGridItem = forwardRef<HTMLDivElement, LayoutGridItemProps>(
  ({ children, colSpan = 1, rowSpan = 1, className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`layout__grid-item layout__grid-item--col-${colSpan} layout__grid-item--row-${rowSpan} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

LayoutGridItem.displayName = "LayoutGridItem";

// layout footer
interface LayoutFooterProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode;
  sticky?: boolean;
  height?: "sm" | "md" | "lg";
  shadow?: boolean;
}

export const LayoutFooter = forwardRef<HTMLElement, LayoutFooterProps>(
  (
    {
      children,
      sticky = false,
      height = "md",
      shadow = true,
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <footer
        ref={ref}
        className={`layout__footer layout__footer--${height} ${
          sticky ? "layout__footer--sticky" : ""
        } ${shadow ? "layout__footer--shadow" : ""} ${className}`}
        {...props}
      >
        <div className="layout__footer-content">{children}</div>
      </footer>
    );
  },
);

LayoutFooter.displayName = "LayoutFooter";

// layout footer section
interface LayoutFooterSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  align?: "left" | "center" | "right";
}

export const LayoutFooterSection = forwardRef<
  HTMLDivElement,
  LayoutFooterSectionProps
>(({ children, align = "left", className = "", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`layout__footer-section layout__footer-section--${align} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

LayoutFooterSection.displayName = "LayoutFooterSection";

// layout divider
// horizontal or vertical divider with spacing options
interface LayoutDividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  spacing?: "sm" | "md" | "lg";
}

export const LayoutDivider = forwardRef<HTMLHRElement, LayoutDividerProps>(
  (
    { orientation = "horizontal", spacing = "md", className = "", ...props },
    ref,
  ) => {
    return (
      <hr
        ref={ref}
        className={`layout__divider layout__divider--${orientation} layout__divider--spacing-${spacing} ${className}`}
        {...props}
      />
    );
  },
);

LayoutDivider.displayName = "LayoutDivider";

// layout spacer
// empty space for layout adjustments
interface LayoutSpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  orientation?: "horizontal" | "vertical";
}

export const LayoutSpacer = forwardRef<HTMLDivElement, LayoutSpacerProps>(
  (
    { size = "md", orientation = "horizontal", className = "", ...props },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={`layout__spacer layout__spacer--${size} layout__spacer--${orientation} ${className}`}
        {...props}
      />
    );
  },
);

LayoutSpacer.displayName = "LayoutSpacer";

// default export
export default Layout;
