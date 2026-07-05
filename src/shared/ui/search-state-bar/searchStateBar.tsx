import "./searchStateBar.css";

import addIcon from "~/shared/assets/icons/add.icon";
import searchIcon from "~/shared/assets/icons/search.icon";

import IconButton from "../icon-button/icon-button";
import TextInput from "../text-input/text-input";
import Button from "../button/button";
import Dropdown from "../dropdown/dropdown";
import useLanguage from "~/shared/lib/hooks/use-language";

type SearchStateBarTab<TValue> = {
  label: string;
  value: TValue;
  count?: number;
  active: boolean;
};

type SearchByItem = { label: string; value: unknown };

interface SearchStateBarProps<TValue> {
  title?: string;
  tabs: SearchStateBarTab<TValue>[];
  placeholder: string;
  keyword?: string | null;
  searchByItems?: SearchByItem[];
  searchByIndex?: number;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  onTabChange?: (value: TValue) => void;
  onCreateClick?: () => void;
  onChangeKeyword?: (value: string) => void;
  onClearKeyword?: () => void;
  onSearchByChange?: (index: number) => void;
}

const SEARCH_BY_DROPDOWN_TYPE = "search-state-bar-by";

export const SearchStateBar = <TValue, _>({
  tabs,
  placeholder,
  keyword,
  searchByItems,
  searchByIndex,
  onSubmit,
  onTabChange,
  onCreateClick,
  onChangeKeyword,
  onClearKeyword,
  onSearchByChange,
}: SearchStateBarProps<TValue>) => {
  const { mui } = useLanguage();

  const hasSearchBy = !!searchByItems && searchByItems.length > 0;

  return (
    <form onSubmit={onSubmit}>
      <section className="proposal-search-state-bar">
        <div className="proposal-search-state-bar__divider" />

        <div className="proposal-search-state-bar__filters">
          <div className="proposal-search-state-bar__tabs-and-action">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                className={`proposal-search-state-bar__tab ${tab.active ? "is-active" : ""}`}
                onClick={() => onTabChange?.(tab.value)}
              >
                <span className="proposal-search-state-bar__tab-label">{tab.label}</span>
                {tab.count !== undefined && <span className="proposal-search-state-bar__tab-count">{tab.count}</span>}
              </button>
            ))}
          </div>

          <div className="proposal-search-state-bar__search-wrap">
            {hasSearchBy && (
              <div className="proposal-search-state-bar__search-by">
                <Dropdown
                  type={SEARCH_BY_DROPDOWN_TYPE}
                  index={searchByIndex ?? -1}
                  items={searchByItems!}
                  placeholder={mui["_filter_by"]}
                  onSelect={(_type: string, index: number) => onSearchByChange?.(index)}
                />
              </div>
            )}
            <TextInput
              name="keyword"
              placeholder={placeholder}
              value={keyword ?? ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChangeKeyword?.(e.target.value)}
              onClear={onClearKeyword}
            />
            <IconButton type="submit" className="hover-primary-light" aria-label="검색">
              {searchIcon}
            </IconButton>
          </div>

          {onCreateClick && (
            <div className="proposal-search-state-bar__filter-actions">
              <Button type="button" className="primary" onClick={onCreateClick}>
                {addIcon}
                <span>{mui["_dao_action_register"]}</span>
              </Button>
            </div>
          )}
        </div>
      </section>
    </form>
  );
};
