type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  centered?: boolean;
};

export default function SectionHeading({ eyebrow, title, text, centered = false }: Props) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-3 text-sm font-nav uppercase tracking-wide text-primary">{eyebrow}</p>}
      <h2 className="text-3xl font-heading text-secondary sm:text-4xl lg:text-5xl leading-tight">{title}</h2>
      {text && <p className="mt-5 text-base font-body leading-8 text-ink/70 sm:text-lg">{text}</p>}
    </div>
  );
}
