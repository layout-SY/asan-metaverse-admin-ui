import { useEffect, useRef, useState } from "react";
import "./dropdown.css";

import keyboardArrowDownIcon from "~/shared/assets/icons/keyboard-arrow-down.icon";

interface DropdownPropTypes {
  type: string | number;
  index: number;
  items: { label: string; value: unknown }[];
  label?: string;
  placeholder?: string;
  onSelect: Function;
  disabled?: boolean;
}

const Dropdown = (props: DropdownPropTypes) => {
  const { type, index, items, label, placeholder, onSelect, disabled } = props;

  const ref = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState<boolean>(false);

  const _label = () => {
    if (label) return label;
    if (index < 0) {
      return placeholder || "";
    } else {
      return items[index]?.label || "";
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleOutsideClick = (e: Event) => {
    if (ref.current && !ref.current.contains(e.target as Node)) {
      setOpen(false);
    }
  };

  const _handleClick = (i: number) => {
    if (disabled) return;
    setOpen((prev) => !prev);
    if (i === index) i = -1;
    onSelect(type, i);
  };

  return (
    <div className="dropdown" ref={ref} aria-expanded={open}>
      <button
        type="button"
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        disabled={items.length === 0 || disabled}
      >
        <span className="ellipsis">{_label()}</span>
        {!disabled && keyboardArrowDownIcon}
      </button>
      {items.length > 0 && (
        <ul>
          {items.map((x, i: number) => (
            <li key={i}>
              <button
                type="button"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  _handleClick(i);
                }}
                aria-selected={i == index}
              >
                <span className="ellipsis">{x.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
