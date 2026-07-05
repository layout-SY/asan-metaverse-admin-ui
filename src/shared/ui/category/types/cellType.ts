import { type CategoryBadgeColor } from "../category-badge";

export interface CategoryCellType {
  category: string;
  color?: CategoryBadgeColor;
  label?: string;
}
