import type { ReactNode } from "react";

// Shared section shell: thin top rule, label column on wide screens, soft reveal.
export function Section({
  id,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="page-x mx-auto max-w-page py-20 md:py-28">
        <header data-reveal className="mb-12 grid gap-3 md:mb-16 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
          <p className="label pt-2">{label}</p>
          <div className="min-w-0">
            <h2 id={`${id}-title`} className="text-[2.05rem] font-medium leading-[1.1] tracking-[-0.015em] md:text-[2.85rem]">
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-[58ch] text-muted">{intro}</p>}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
