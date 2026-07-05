import "./no-result.css";

import useLanguage from "~/shared/lib/hooks/use-language";

import blockIcon from "~/shared/assets/icons/block.icon";

const NoResults: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, ...props }) => {
  const { mui } = useLanguage();
  return (
    <div className="no-results" {...props}>
      {blockIcon}
      {mui["_table_empty"]}
    </div>
  );
};

export default NoResults;
