import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  columns?: 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
};

export default function InfoGrid({ children, columns = 4, gap = "md" }: Props) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  const gaps = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
  };

  return <div className={`grid ${gaps[gap]} ${gridCols[columns]}`}>{children}</div>;
}
