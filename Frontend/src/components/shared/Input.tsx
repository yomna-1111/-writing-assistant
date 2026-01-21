import React, { useId } from "react";
import "../../styles/components/shared/Input.css";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

/**
 * input component
 * controlled input with lavel, error state, and helper text
 *
 * alway provide an 'id' prop to ensure consistent id between renders, otherwise a random id will be generated
 * using React's useId hook (stable across the component's lifecycle)
 */

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      fullWidth = false,
      icon,
      className = "",
      id,
      ...props
    },
    ref,
  ) => {
    // useId generates a stable, unique ID across renders
    const generatedId = useId();
    const inputId = id || generatedId;
    const hasError = !!error;

    const wrapperClass = [
      "input-wrapper",
      fullWidth && "input-wrapper--full-width",
      hasError && "input-wrapper--error",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={wrapperClass}>
        {label && (
          <label htmlFor={inputId} className="input__label">
            {label}
            {props.required && <span className="input__required">*</span>}
          </label>
        )}

        <div className="input__container">
          {icon && <span className="input__icon">{icon}</span>}
          <input
            ref={ref}
            id={inputId}
            className={`input ${hasError ? "input--error" : ""}`}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>

        {hasError && (
          <span id={`${inputId}-error`} className="input__error">
            {error}
          </span>
        )}

        {helperText && !hasError && (
          <span className="input__helper">{helperText}</span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
