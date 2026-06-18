import type { ReactNode } from "react";

type Props = {
  children: [ReactNode, ReactNode];
  reverse?: boolean;
};

export default function InfoSplit({ children, reverse }: Props) {
  return (
    <div
      className={`grid items-center gap-12 lg:grid-cols-2 ${
        reverse ? "[&>:first-child]:lg:order-2" : ""
      }`}
    >
      {children[0]}
      {children[1]}
    </div>
  );
}
