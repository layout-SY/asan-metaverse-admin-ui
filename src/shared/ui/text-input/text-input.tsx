import { useEffect, useState } from "react";
import "./text-input.css";

import closeIcon from "~/shared/assets/icons/close.icon";
import visibilityIcon from "~/shared/assets/icons/visibility.icon";
import visibilityOffIcon from "~/shared/assets/icons/visibility-off.icon";

interface TextInputPropTypes extends React.InputHTMLAttributes<HTMLInputElement> {
  enableClear?: boolean;
  enableShow?: boolean;
  error?: boolean;
  onClear?: () => void;
}

const TextInput = ({ enableClear = true, enableShow = false, onClear, ...props }: TextInputPropTypes) => {
  const [_value, _setValue] = useState<string>("");
  const [_isShow, _setIsShow] = useState<boolean>(true);

  useEffect(() => {
    if (enableShow) {
      _setIsShow(false);
    }
  }, [enableShow]);

  const renderClear = () => {
    if (props.disabled) return;
    if (props.readOnly) return;
    if (!enableClear) return;
    if (!props.value) return;

    return (
      <button type="button" tabIndex={-1} onClick={onClear}>
        {closeIcon}
      </button>
    );
  };

  const renderShow = () => {
    if (props.disabled) return;
    if (props.readOnly) return;
    if (!enableShow) return;

    return (
      <button type="button" tabIndex={-1} className="custom-input" onClick={() => _setIsShow((prev) => !prev)} aria-label={_isShow ? "hide" : "show"}>
        {_isShow ? visibilityOffIcon : visibilityIcon}
      </button>
    );
  };

  return (
    <div className="text-input-wrapper" data-disabled={props.disabled} data-readonly={props.readOnly}>
      <input type={enableShow ? (_isShow ? "text" : "password") : "text"} {...props} className="custom-input" />
      {renderClear()}
      {renderShow()}
    </div>
  );
};

export default TextInput;
