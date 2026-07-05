import "./toggle-switch.css";

interface ToggleSwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const ToggleSwitch = ({ checked, onChange, className, disabled, ...props }: ToggleSwitchProps) => {
  const _class = className ? ["toggle-switch", className].join(" ") : "toggle-switch";

  return (
    <div className="toggle-switch-wrapper">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        data-checked={checked}
        className={_class}
        onClick={(e) => {
          e.stopPropagation();
          onChange(!checked);
        }}
        {...props}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
};

export default ToggleSwitch;
