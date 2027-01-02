import type { CSSProperties, ReactNode } from "react";

/** Server-rendered motion: a short CSS entrance, with no animation runtime in the client bundle. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const style = delay > 0 ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;
  return <div className={`content-reveal ${className}`} style={style}>{children}</div>;
}

export function FloatIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`float-in ${className}`}>{children}</div>;
}
