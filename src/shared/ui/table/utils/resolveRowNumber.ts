import type { TableCellContext } from "../interface/columnDef";

export const resolveRowNumber = <TRow>(ctx: Pick<TableCellContext<TRow>, "rowIndex" | "itemCount" | "page" | "pageSize" | "rowsLength">): number => {
  const { rowIndex, itemCount, page, pageSize, rowsLength } = ctx;
  if (itemCount != null && page != null && pageSize != null && pageSize > 0) {
    const num = itemCount - (page - 1) * pageSize - rowIndex;
    if (num >= 1) return num;
  }
  if (rowsLength != null) {
    return Math.max(1, rowsLength - rowIndex);
  }
  return rowIndex + 1;
};
