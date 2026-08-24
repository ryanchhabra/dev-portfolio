import { useEffect, useState, type ReactNode } from "react";

interface FloatInProps {
  children: ReactNode;
  delay?: number;
  durationMs?: number;
  className?: string;
}

/**
 * Ported from alphamath's FloatIn: a mount-triggered CSS transition
 * (not a keyframe animation), so multiple instances staggered by `delay`
 * compose cleanly without editing a stylesheet per element.
 */
export default function FloatIn({
  children,
  delay = 0,
  durationMs = 500,
  className = "",
}: FloatInProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      style={{ transitionDuration: `${durationMs}ms`, transitionDelay: `${delay}ms` }}
      className={["float-in", visible ? "float-in-visible" : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
