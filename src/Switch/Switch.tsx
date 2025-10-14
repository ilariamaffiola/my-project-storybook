import type React from "react";
import "./Switch.css";

type SwitchProps = {
  variant?: "default" | "primary" | "danger" | "custom";
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  ariaLabel?: string;
} & React.HTMLAttributes<HTMLDivElement>;

export const Switch: React.FC<SwitchProps> = ({
  variant = "default",
  checked,
  onChange,
  disabled = false,
  className = "",
  ...attrs
}) => {
  const handleToggle = () => {
    if (!disabled) onChange(!checked);
  };

const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
  if(!disabled && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    onChange(!checked);
  }
};

  return (
    <div
      className={`switch ${variant} 
      ${checked ? "on" : "off"} 
      ${disabled ? "disabled" : ""} 
      ${className}`}
      data-checked={checked}
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      aria-label={attrs["aria-label"] || "Toggle"}
      tabIndex={disabled ? -1 : 0}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      {...attrs}
    >
      <div className="thumb" />
    </div>
  );
};
