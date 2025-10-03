import React, { useState } from "react";
import * as Icon from "react-feather";
import "./SearchBar.css";

type SearchBarProps = {
  placeholder?: string;
  onSearch: (value: string) => void;
  IconPosition?: "left" | "right";
  className?: string;
  icon?: keyof typeof Icon; // permette di passare qualsiasi icona da react-feather
};

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search...",
  onSearch,
  className = "",
  IconPosition = "right",
  icon = "Search",
}) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
  };

  const IconComponent = icon ? (Icon as Record<string, React.FC<any>>)[icon] : null;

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
      />

      {IconComponent && IconPosition === "right" && (
        <div className="input-icon right">
          <IconComponent />
        </div>
      )}
    </form>
  );
};
