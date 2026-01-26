import React, { useState, useEffect, useRef } from "react";
import "../../styles/components/shared/Dropdown.css";

interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right" | "center";
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * dropdown component
 * accessible dropdown menu with keyboard and click-outside support
 */
export const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  ({ trigger, children, align = "left", onOpenChange, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      onOpenChange?.(isOpen);
    }, [isOpen, onOpenChange]);

    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          menuRef.current &&
          triggerRef.current &&
          !menuRef.current.contains(e.target as Node) &&
          !triggerRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
          document.removeEventListener("mousedown", handleClickOutside);
      }
    }, [isOpen]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setIsOpen(true);
      }
    };

    return (
      <div ref={ref} className="dropdown" onKeyDown={handleKeyDown} {...props}>
        <button
          ref={triggerRef}
          className="dropdown__trigger"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="menu"
          aria-expanded={isOpen}
        >
          {trigger}
        </button>

        {isOpen && (
          <div
            ref={menuRef}
            className={`dropdown__menu dropdown__menu--${align}`}
            role="menu"
          >
            {children}
          </div>
        )}
      </div>
    );
  },
);

Dropdown.displayName = "Dropdown";

interface DropdownItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  disabled?: boolean;
  variant?: "default" | "danger";
}

export const DropdownItem = React.forwardRef<HTMLDivElement, DropdownItemProps>(
  (
    {
      children,
      disabled = false,
      variant = "default",
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={`dropdown__item dropdown__item--${variant} ${className}`.trim()}
        role="menuitem"
        aria-disabled={disabled}
        {...props}
      >
        {children}
      </div>
    );
  },
);

DropdownItem.displayName = "DropdownItem";
