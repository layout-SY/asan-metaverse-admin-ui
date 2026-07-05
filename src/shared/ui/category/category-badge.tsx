import useLanguage from "~/shared/lib/hooks/use-language";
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
  const { mui } = useLanguage();

  if (category === undefined || category === null || String(category).trim() === "") {
    return null;
  }

  const categoryKey = String(category).trim().toUpperCase();
  const resolvedColor = color ?? resolveCategoryColor(categoryKey);
  const labelKey = `_dao_proposal_category_${categoryKey.toLowerCase()}` as keyof typeof mui;
  const resolvedLabel = label ?? mui[labelKey] ?? categoryKey;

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
