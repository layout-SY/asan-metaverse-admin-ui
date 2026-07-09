import "./no-result.css";


import blockIcon from "~/shared/assets/icons/block.icon";

const NoResults: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, ...props }) => {
  return (
    <div className="no-results" {...props}>
      {blockIcon}
      {"내역이 없습니다."}
    </div>
  );
};

export default NoResults;
