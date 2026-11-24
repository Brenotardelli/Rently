interface SectionTitleProps {
  children: React.ReactNode;
}

export default function SectionTitle({ children }: SectionTitleProps) {
  return <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{children}</h2>;
}
