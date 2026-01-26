import React, { useState } from "react";
import "../../styles/components/shared/Tabs.css";

interface TabsContextType {
  activeValue: string;
  setActiveValue: (value: string) => void;
}

const TabsContext = React.createContext<TabsContextType | undefined>(undefined);

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  children: React.ReactNode;
  onValueChange?: (value: string) => void;
}

/**
 * tabs component
 * tab navigation with content panels
 */

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ defaultValue, children, onValueChange, ...props }, ref) => {
    const [activeValue, setActiveValue] = useState(defaultValue);

    const handleValueChange = (value: string) => {
      setActiveValue(value);
      onValueChange?.(value);
    };

    return (
      <TabsContext.Provider
        value={{ activeValue, setActiveValue: handleValueChange }}
      >
        <div ref={ref} className="tabs" {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  },
);

Tabs.displayName = "Tabs";

interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ children, ...props }, ref) => {
    return (
      <div ref={ref} className="tabs__list" role="tablist" {...props}>
        {children}
      </div>
    );
  },
);

TabsList.displayName = "TabsList";

interface TabsTriggerProps extends React.HTMLAttributes<HTMLButtonElement> {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

export const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  TabsTriggerProps
>(({ value, children, disabled = false, ...props }, ref) => {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error("TabsTrigger must be used within Tabs");

  const isActive = context.activeValue === value;

  return (
    <button
      ref={ref}
      className={`tabs__trigger ${isActive ? "tabs__trigger--active" : ""}`}
      role="tab"
      aria-selected={isActive}
      aria-disabled={disabled}
      disabled={disabled}
      onClick={() => !disabled && context.setActiveValue(value)}
      {...props}
    >
      {children}
    </button>
  );
});

TabsTrigger.displayName = "TabsTrigger";

interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  children: React.ReactNode;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, children, ...props }, ref) => {
    const context = React.useContext(TabsContext);
    if (!context) throw new Error("TabsContent must be used within Tabs");

    const isActive = context.activeValue === value;

    if (!isActive) return null;

    return (
      <div ref={ref} className="tabs__content" role="tabpanel" {...props}>
        {children}
      </div>
    );
  },
);

TabsContent.displayName = "TabsContent";
