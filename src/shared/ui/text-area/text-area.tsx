import "./text-area.css";
import React from "react";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(({ ...props }, ref) => {
  return <textarea ref={ref} className="text-area-component" {...props} />;
});

TextArea.displayName = "TextArea";

export default TextArea;
