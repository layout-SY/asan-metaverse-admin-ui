import type { ReactNode } from "react";
import { AuthorBadge } from "../../author/author-badge";
import { StatusBadge } from "../../status/status-badge";
import { formatDateToLocalTimezone } from "~/shared/lib/utils/date.util";
import type { CellValueMap } from "../interface/columnDef";
import { CategoryBadge } from "../../category/category-badge";
import { OpenDetailActionCell } from "./openDetailActionCell";

type AccessorCellProps<TRow> = {
  [K in keyof CellValueMap]: {
    row: TRow;
    type: K;
    value: CellValueMap[K];
    placeholder?: ReactNode;
  };
}[keyof CellValueMap];

type ActionCellProps<TRow> = {
  row: TRow;
  type: "open_detail";
  onOpenDetail?: (row: TRow) => void;
};

type CommonCellProps<TRow> = AccessorCellProps<TRow> | ActionCellProps<TRow>;

type GenericAccessorCellProps<TRow, TType extends keyof CellValueMap> = {
  row: TRow;
  type: TType;
  value: CellValueMap[TType];
  placeholder?: ReactNode;
};

const normalizeText = <TValue, _>(value: TValue, placeholder: ReactNode): ReactNode => {
  if (value === null || value === undefined || value === "") {
    return placeholder;
  }

  return String(value);
};

export function commonCell<TRow, TType extends keyof CellValueMap>(props: GenericAccessorCellProps<TRow, TType>): ReactNode;
export function commonCell<TRow>(props: ActionCellProps<TRow>): ReactNode;
export function commonCell<TRow>(props: CommonCellProps<TRow>): ReactNode {
  switch (props.type) {
    case "date": {
      const formattedDate = props.value ? formatDateToLocalTimezone(String(props.value), "YYYY-MM-DD") : (props.placeholder ?? "-");
      const dateTitle = typeof formattedDate === "string" ? formattedDate : undefined;

      return (
        <span className="ellipsis" title={dateTitle}>
          {formattedDate}
        </span>
      );
    }
    case "status": {
      return <StatusBadge status={props.value.status} label={props.value.label} className={props.value.className} variant={props.value.variant} />;
    }
    case "category": {
      return <CategoryBadge category={props.value.category} color={props.value.color} label={props.value.label} />;
    }

    case "author": {
      return <AuthorBadge author={props.value.author} className={props.value.className} nameClassName={props.value.nameClassName} />;
    }
    case "numbering_text": {
      const resolvedValue = normalizeText(props.value, props.placeholder ?? "-");
      const title = typeof resolvedValue === "string" ? resolvedValue : undefined;

      return (
        <span className="ellipsis" title={title}>
          # {resolvedValue}
        </span>
      );
    }
    case "open_detail": {
      return <OpenDetailActionCell row={props.row} onOpenDetail={props.onOpenDetail} />;
    }
    case "text":
    default: {
      const resolvedValue = normalizeText(props.value, props.placeholder ?? "-");
      const title = typeof resolvedValue === "string" ? resolvedValue : undefined;

      return (
        <span className="ellipsis" title={title}>
          {resolvedValue}
        </span>
      );
    }
  }
}
