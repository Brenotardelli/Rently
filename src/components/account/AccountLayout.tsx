import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";

interface AccountLayoutProps {
  title: string;
  description: string;
  prompt: { text: string; link: string; to: string };
  children: ReactNode;
}

export default function AccountLayout({ title, description, prompt, children }: AccountLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      aria-labelledby="account-title"
      className="bg-[#f4f6f5] px-4 pt-10 pb-12 font-body leading-[1.45] text-navy-900 [--color-brand-500:#16a085] [--color-text-muted:#52645e] sm:px-8 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto grid max-w-3xl gap-8">
        <div className="space-y-3 text-center">
          <h1 id="account-title" className="font-heading text-3xl font-bold leading-[1.45] sm:text-[40px]">
            {title}
          </h1>
          <p className="text-text-muted">{description}</p>
        </div>

        {children}

        <p className="flex flex-wrap justify-center gap-x-1.5 text-center text-sm text-text-muted">
          {prompt.text}
          <Link to={prompt.to} className="text-brand-500 hover:text-brand-600 hover:underline">
            {prompt.link}
          </Link>
        </p>
      </div>
    </section>
  );
}
