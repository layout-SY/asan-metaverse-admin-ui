import "./status-badge.css";

import useLanguage from "~/shared/lib/hooks/use-language";

export type StatusBadgeColor = "positive" | "neutral" | "warning" | "danger" | "info" | "deleted";

const joinClassName = (...tokens: Array<string | undefined>) => {
  return tokens.filter(Boolean).join(" ");
};

const resolveDefaultColor = (status: string): StatusBadgeColor => {
  switch (status) {
    case "ACTIVE":
    case "PASSED":
    case "EXECUTED":
    case "RESOLVED":
    case "APPROVE":
    case "HOLD":
      return "positive";
    case "PENDING":
    case "PENDING_REVIEW":
    case "HIDDEN":
    case "CLOSED":
      return "neutral";
    case "FINALIZING":
    case "OPEN":
      return "info";
    case "REPORTED":
      return "warning";
    case "REJECT":
    case "REJECTED":
    case "REJECTED_ADMIN":
    case "REJECTED_ABUSIVE":
    case "CANCELED":
    case "NONE":
    case "EXECUTE_FAILED":
    case "REVOKED":
    case "LOCKED":
    case "SUSPENDED":
      return "danger";
    case "DELETED":
      return "deleted";
    default:
      return "neutral";
  }
};

type StatusBadgeProps = {
  status?: string | null;
  className?: string;
  label: string;
  variant?: "default" | "compact";
};

export const StatusBadge = ({ status, className, label, variant = "default" }: StatusBadgeProps) => {
  const { mui } = useLanguage();

  if (!status) {
    return <span className={joinClassName("status-badge", className)}>-</span>;
  }

  const normalizedStatus = String(status).toUpperCase();

  return (
    <span
      className={joinClassName("status-badge", className, variant === "compact" ? "status-badge--compact" : undefined)}
      title={normalizedStatus}
      data-status={normalizedStatus}
      data-color={resolveDefaultColor(normalizedStatus)}
    >
      {mui[label as keyof typeof mui]}
    </span>
  );
};
