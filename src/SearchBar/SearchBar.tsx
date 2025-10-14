import React, { useState } from "react";
import * as Icon from "react-feather";
import "./SearchBar.css";

type SearchBarProps = {
  placeholder?: string;
  onSearch: (value: string) => void;
  IconPosition?: "left" | "right";
  className?: string;
  icon?: keyof typeof Icon; 
  value?: string;
  disabled?: boolean;
};

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search...",
  onSearch,
  className = "",
  IconPosition = "right",
  icon = "Search",
  value: initialValue = "",
  disabled = false,
}) => {
  const [value, setValue] = useState(initialValue);
  const [hasError, setHasError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!value.trim()){
      setHasError(true);
      return;
    }
    setHasError(false);
    onSearch(value);
    setValue("");
  };

  const IconComponent = icon && Icon[icon] ? Icon[icon] : null;

  return (
    <form className={`search-bar ${className}`} onSubmit={handleSubmit}>
      {IconComponent && IconPosition === "left" && (
        <div className="input-icon left">
          <IconComponent />
        </div>
      )}

      <input
        type="text"
        className="search-input"
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        aria-label={placeholder}
        aria-invalid={hasError}
        disabled={disabled}
      />

      {IconComponent && IconPosition === "right" && (
        <div className="input-icon right">
          <IconComponent />
        </div>
      )}
    </form>
  );
};
