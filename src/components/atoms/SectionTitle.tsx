interface SectionTitleProps {
  children: string;
}

export function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h2 className="font-display text-3xl font-medium tracking-tight text-fg md:text-5xl">
      {children}
    </h2>
  );
}
