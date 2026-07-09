import "./category-badge.css";

export type CategoryBadgeColor = "purple" | "gray" | "green" | "blue";

type CategoryBadgeProps = {
  category: string;
  color?: CategoryBadgeColor;
  label?: string;
};

const resolveCategoryColor = (normalizedCategory: string): CategoryBadgeColor => {
  switch (normalizedCategory) {
    case "ETC":
      return "purple";
    case "BUSINESS":
      return "gray";
    case "ECONOMY":
      return "green";
    case "POLICY":
      return "blue";
    default:
      return "purple";
  }
};

export const CategoryBadge = ({ category, color, label }: CategoryBadgeProps) => {
  if (category === undefined || category === null || String(category).trim() === "") {
    return null;
  }

  const categoryKey = String(category).trim().toUpperCase();
  const resolvedColor = color ?? resolveCategoryColor(categoryKey);
  const resolvedLabel = label ?? categoryKey;

  return (
    <span
      className={`category-badge category-badge--${resolvedColor}`}
      title={categoryKey}
      data-category={categoryKey}
      data-color={resolvedColor}
    >
      {resolvedLabel}
    </span>
  );
};
