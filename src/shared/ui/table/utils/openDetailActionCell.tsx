import visibilityIcon from "~/shared/assets/icons/visibility.icon";
import IconButton from "../../icon-button/icon-button";

type OpenDetailActionCellProps<TRow> = {
  row: TRow;
  onOpenDetail?: (row: TRow) => void;
};

export const OpenDetailActionCell = <TRow,>({ row, onOpenDetail }: OpenDetailActionCellProps<TRow>) => {
  return (
    <IconButton
      type="button"
      className="open-detail-action-cell"
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        onOpenDetail?.(row);
      }}
    >
      {visibilityIcon}
    </IconButton>
  );
};
