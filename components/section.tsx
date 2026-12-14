import type { ReactNode } from "react";

// A page section with its title in a left rail on wide screens.
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-6 border-t border-line py-14 md:py-20"
    >
      <div className="wrap grid gap-6 md:grid-cols-12 md:gap-10">
        <h2
          id={`${id}-title`}
          className="display text-2xl md:sticky md:top-8 md:col-span-3 md:self-start"
        >
          {title}
        </h2>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
