import "./icon-button.css";

const IconButton = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const _class = props.className ? ["icon-button", props.className].join(" ") : "icon-button";

  return (
    <button {...props} className={_class}>
      {props.children}
    </button>
  );
};

export default IconButton;
