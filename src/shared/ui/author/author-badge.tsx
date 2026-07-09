import { getAuthorAvatarColorByAuthorId } from "~/shared/lib/utils/selectColor";
import "./author-badge.css";

import type { AuthorCellType } from "./types/cellType";

interface AuthorBadgeProps {
  author?: AuthorCellType["author"];
  className?: string;
  nameClassName?: string;
  showId?: boolean;
}

const joinClassName = (...tokens: Array<string | undefined>) => {
  return tokens.filter(Boolean).join(" ");
};

export const AuthorBadge = ({ author, className, nameClassName, showId = false }: AuthorBadgeProps) => {

  if (!author?.name) {
    return <span className={joinClassName("author-badge__name", nameClassName)}>{"이름 없음"}</span>;
  }

  if (!author.id) {
    return <p className={joinClassName("author-badge__name", nameClassName)}>{"미존재 계정"}</p>;
  }

  const { bg, text } = getAuthorAvatarColorByAuthorId(author.id);
  const initial = author.name.slice(0, 1).toUpperCase();
  const authorLabel = showId ? `${author.name} (#${author.id})` : author.name;

  return (
    <div className={joinClassName("author-badge", className)}>
      {author.id > 0 ? (
        <>
          <span className="author-badge__avatar" style={{ backgroundColor: bg, color: text }}>
            {initial}
          </span>
          <span className={joinClassName("author-badge__name", nameClassName)} title={authorLabel}>
            {authorLabel}
          </span>
        </>
      ) : (
        <span className={joinClassName("author-badge__name", nameClassName)}>{"이름 없음"}</span>
      )}
    </div>
  );
};
