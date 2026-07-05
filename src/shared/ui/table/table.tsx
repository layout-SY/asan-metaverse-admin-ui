import "./table.css";

import type { ReactNode } from "react";
import { commonCell } from "./utils/commonCell";
import Pagination from "../pagination/pagination";
import type { TableCellContext, TableColumnDef } from "./interface/columnDef";
import NoResults from "../no-results/no-results";
import { resolveRowNumber } from "./utils/resolveRowNumber";

type TableProps<TRow> = {
  isLoading?: boolean;
  columns: TableColumnDef<TRow>[];
  rows: TRow[];
  emptyContent?: ReactNode;
  getRowClassName?: (row: TRow, rowIndex: number) => string | undefined;
  page?: number;
  itemCount?: number;
  pageSize?: number;
  pageCount?: number;
  handler?: (page: number) => void;
};

const joinClassName = (...tokens: Array<string | undefined>) => {
  return tokens.filter(Boolean).join(" ");
};

const resolveOpenDetailActionClassName = <TRow,>(column: TableColumnDef<TRow>) => {
  return column.kind === "action" && column.type === "open_detail" ? "is-open-detail-action-column" : undefined;
};

const Table = <TRow,>({
  isLoading,
  columns,
  rows,
  emptyContent,
  page,
  itemCount,
  pageSize,
  pageCount,
  handler,
  getRowClassName,
}: TableProps<TRow>) => {
  const stickyRightColumnIndexes = columns.reduce<number[]>((acc, column, index) => {
    if (column.sticky === "right") {
      acc.push(index);
    }

    return acc;
  }, []);
  const secondaryStickyRightColumnIndex = stickyRightColumnIndexes.length > 1 ? stickyRightColumnIndexes[stickyRightColumnIndexes.length - 2] : undefined;

  const resolveStickyClassName = (column: TableColumnDef<TRow>, columnIndex: number) => {
    if (column.sticky !== "right") return undefined;

    return joinClassName("is-sticky-right", columnIndex === secondaryStickyRightColumnIndex ? "is-sticky-right-secondary" : undefined);
  };

  return (
    <div className="table">
      <section className="table__section">
        <div className="table__wrapper">
          <table className="table__content">
            <thead>
              <tr className="table__head-row">
                <th className="table__th col-number">
                  <span className="table__th-text">index</span>
                </th>
                {columns.map((column, index) => (
                  <th
                    key={index}
                    className={joinClassName(
                      "table__th",
                      column.className,
                      resolveStickyClassName(column, index),
                      resolveOpenDetailActionClassName(column),
                    )}
                  >
                    <span className="table__th-text">{column.header}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => {
                return (
                  <tr key={rowIndex} className={joinClassName("table__row", getRowClassName?.(row, rowIndex))}>
                    <td className="table__td col-number">
                      <span className="col-number__value" title={String(resolveRowNumber({ rowIndex, itemCount, page, pageSize, rowsLength: rows.length }))}>
                        {resolveRowNumber({ rowIndex, itemCount, page, pageSize, rowsLength: rows.length })}
                      </span>
                    </td>
                    {columns.map((column, columnIndex) => {
                      let renderedCell: ReactNode;

                      switch (column.kind) {
                        case "accessor": {
                          renderedCell = commonCell({
                            row,
                            type: column.type,
                            value: column.accessor({ row, rowIndex }),
                          });
                          break;
                        }
                        case "action": {
                          renderedCell = commonCell({ row, type: column.type, onOpenDetail: column.onOpenDetail });
                          break;
                        }
                        case "custom":
                        default: {
                          const context: TableCellContext<TRow> = {
                            row,
                            rowIndex,
                            column,
                            itemCount,
                            page,
                            pageSize,
                            rowsLength: rows.length,
                          };
                          renderedCell = column.cell(context);
                          break;
                        }
                      }

                      const isIdColumn = !!column.dimAsId;
                      const stickyClassName = resolveStickyClassName(column, columnIndex);
                      const openDetailClassName = resolveOpenDetailActionClassName(column);

                      return (
                        <td
                          key={column.id}
                          className={joinClassName(
                            "table__td",
                            column.className,
                            isIdColumn ? "is-id-column" : undefined,
                            stickyClassName,
                            openDetailClassName,
                          )}
                        >
                          {renderedCell}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
              {!rows.length && !!emptyContent && (
                <tr className="table__row">
                  <td className="table__td" colSpan={columns.length}>
                    {emptyContent}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {!isLoading && !rows?.length && <NoResults />}

      <Pagination page={page || 1} pageCount={pageCount || 1} handler={handler || (() => {})} />
    </div>
  );
};

export default Table;
