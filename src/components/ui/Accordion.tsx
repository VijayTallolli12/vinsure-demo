import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

type Item = {
  id: string;
  title: string;
  content: ReactNode;
};

type Props = {
  items: Item[];
};

export default function Accordion({ items }: Props) {
  const [open, setOpen] = useState<string>(items[0]?.id ?? "");

  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative overflow-hidden rounded-[1.5rem] bg-white shadow-card transition-all duration-300 hover:shadow-card-hover"
        >
          <button
            className="relative flex w-full items-center justify-between gap-4 p-6 text-left text-base font-semibold text-secondary transition-colors group-hover:text-primary"
            onClick={() => setOpen(open === item.id ? "" : item.id)}
            type="button"
          >
            {item.title}
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                open === item.id ? "rotate-180" : ""
              }`}
            />
          </button>
          {open === item.id && (
            <div className="px-6 pb-6">
              <div className="border-t border-ink/5 pt-4 leading-8 text-ink/80">{item.content}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
