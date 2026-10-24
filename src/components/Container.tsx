import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/** Centres content at 1200px wide with 24px side padding. */
export function Container({ children, className = "" }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-page px-3 ${className}`}>{children}</div>;
}

/** 4 columns on phones, 8 on tablets, 12 on desktop, with 24px gutters. */
export function Grid({ children, className = "" }: ContainerProps) {
  return (
    <div className={`grid grid-cols-4 gap-x-3 md:grid-cols-8 lg:grid-cols-12 ${className}`}>
      {children}
    </div>
  );
}
