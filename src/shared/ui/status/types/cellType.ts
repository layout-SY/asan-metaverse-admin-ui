export interface StatusCellType {
  status: string;
  label: string;
  className?: string;
  color?: "positive" | "neutral" | "warning" | "danger" | "info";
  variant?: "default" | "compact";
}
