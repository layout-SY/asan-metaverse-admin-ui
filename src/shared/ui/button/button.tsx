import "./button.css";

interface ButtonPropTypes extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

const Button = ({ isLoading = false, ...props }: ButtonPropTypes) => {
  const _class = props.className ? ["button", props.className].join(" ") : "button";

  return (
    <button {...props} className={_class} disabled={props.disabled || isLoading}>
      {isLoading ? <span className="button-loading"></span> : props.children}
    </button>
  );
};

export default Button;
