interface FooterLinksProps {
  title: string;
  links: { label: string; href: string }[];
}

export default function FooterLinks({ title, links }: FooterLinksProps) {
  return (
    <div>
      <h2 className="text-xs font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2 text-xs text-white/65">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="block hover:text-white">{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
