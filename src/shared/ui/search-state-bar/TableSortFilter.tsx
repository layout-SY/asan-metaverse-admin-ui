import useLanguage from "~/shared/lib/hooks/use-language";
import "./TableSortFilter.css";

import keyboardArrowDownIcon from "~/shared/assets/icons/keyboard-arrow-down.icon";
import IconButton from "../icon-button/icon-button";
import refreshIcon from "~/shared/assets/icons/refresh.icon";

export interface TableSortFilterItem {
  label: string;
  value: string | undefined;
}

interface TableSortFilterProps {
  title?: string;
  sortItems?: TableSortFilterItem[];
  currentSort?: string | undefined;
  onSortChange?: (value: string | undefined) => void;
  onReset?: () => void;
}

export const TableSortFilter = ({ title, sortItems = [], currentSort, onSortChange, onReset }: TableSortFilterProps) => {
  const { mui } = useLanguage();

  return (
    <div className="table-sort-filter">
      <h2 className="table-sort-filter__title">{title}</h2>

      <div className="left">
        <IconButton
          type="button"
          className="hover-primary-light"
          title="Reset Filters"
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();
            e.stopPropagation();
            onReset?.();
          }}
        >
          {refreshIcon}
        </IconButton>
      </div>
      {sortItems.length > 0 && (
        <div className="table-sort-filter__sort">
          <span className="table-sort-filter__sort-label">{mui["_dao_sort_label"]}:</span>
          <div className="table-sort-filter__sort-select-wrap">
            <select className="table-sort-filter__sort-select" value={currentSort ?? ""} onChange={(e) => onSortChange?.(e.target.value || undefined)}>
              {sortItems.map((item) => (
                <option key={item.label} value={item.value ?? ""}>
                  {item.label}
                </option>
              ))}
            </select>
            <span className="table-sort-filter__sort-arrow">{keyboardArrowDownIcon}</span>
          </div>
        </div>
      )}
    </div>
  );
};
