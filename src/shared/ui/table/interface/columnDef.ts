import type { ReactNode } from "react";
import { type AuthorCellType } from "../../author/types/cellType";
import { type CategoryCellType } from "../../category/types/cellType";
import { type StatusCellType } from "../../status/types/cellType";

export type TextCellValue = string | number | null | undefined;

export type CellValue = TextCellValue | StatusCellType | AuthorCellType | CategoryCellType;

export interface CellValueMap {
  text: TextCellValue;
  date: TextCellValue;
  author: AuthorCellType;
  status: StatusCellType;
  category: CategoryCellType;
  numbering_text: TextCellValue;
}

export interface TableCellContext<TRow> {
  row: TRow;
  rowIndex: number;
  column: CustomColumn<TRow>;
  itemCount?: number;
  page?: number;
  pageSize?: number;
  rowsLength?: number;
}

export interface TableAccessorValueContext<TRow> {
  row: TRow;
  rowIndex: number;
}

export interface BaseColumn {
  id: number | string;
  header: ReactNode;
  className?: string;
  sticky?: "right";
  dimAsId?: boolean;
}

export interface AccessorColumn<TRow, TType extends keyof CellValueMap> extends BaseColumn {
  kind: "accessor";
  type: TType;
  accessor: (ctx: TableAccessorValueContext<TRow>) => CellValueMap[TType];
}

export interface ActionColumn<TRow> extends BaseColumn {
  kind: "action";
  type: "open_detail";
  onOpenDetail: (row: TRow) => void;
}

export interface CustomColumn<TRow> extends BaseColumn {
  kind: "custom";
  cell: (ctx: TableCellContext<TRow>) => ReactNode;
}

export type AllAccessorColumn<TRow> = {
  [K in keyof CellValueMap]: AccessorColumn<TRow, K>;
}[keyof CellValueMap];

export type TableColumnDef<TRow> = AllAccessorColumn<TRow> | ActionColumn<TRow> | CustomColumn<TRow>;
