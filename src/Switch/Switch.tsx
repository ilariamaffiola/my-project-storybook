import type React from "react";
import "./Switch.css";

type SwitchProps = {
  variant?: "default" | "red" | "pink";
  checked: boolean;
  onChange: (checked: boolean) => void;
} & React.HTMLAttributes<HTMLDivElement>;

export const Switch: React.FC<SwitchProps> = ({
  variant = "default",
  checked,
  onChange,
  className = "",
  ...attrs
}) => {
  const handleToggle = () => {
    onChange(!checked);
  };

  return (
    <div
      className={`switch ${variant} ${checked ? "on" : "off"} ${className}`}
      role="switch"
      aria-checked={checked}
      tabIndex={0}
      onClick={handleToggle}
      {...attrs}
    >
      <div className="thumb" />
    </div>
  );
};
