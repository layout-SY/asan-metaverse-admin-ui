import { useEffect, useMemo, useRef, useState } from "react";

interface FadeInComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number;
  duration?: number;
  children: React.ReactNode;
}

const FadeInComponent = ({ delay = 0, duration = 150, children, style, ...props }: FadeInComponentProps) => {
  const [isActive, setIsActive] = useState(false);
  const [show, setShow] = useState(false);
  const animFrame1 = useRef<number | null>(null);
  const animFrame2 = useRef<number | null>(null);
  const to = useRef<number | null>(null);

  useEffect(() => {
    to.current = window.setTimeout(() => {
      setIsActive(true);

      animFrame1.current = requestAnimationFrame(() => {
        animFrame2.current = requestAnimationFrame(() => setShow(true));
      });
    }, delay);

    return () => {
      if (to.current !== null) clearTimeout(to.current);
      if (animFrame1.current !== null) cancelAnimationFrame(animFrame1.current);
      if (animFrame2.current !== null) cancelAnimationFrame(animFrame2.current);
    };
  }, [delay]);

  const fadeStyle = useMemo(() => {
    return {
      opacity: show ? 1 : 0,
      transform: show ? "translateY(0)" : "translateY(10px)",
      transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
      willChange: "opacity, transform",
      transformOrigin: "50% 50%",
      ...style,
    };
  }, [show, duration, style]);

  return isActive ? (
    <div {...props} style={fadeStyle}>
      {children}
    </div>
  ) : null;
};

export default FadeInComponent;
