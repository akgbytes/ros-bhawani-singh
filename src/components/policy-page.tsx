import type { ReactNode } from "react";

export function PolicyPage({ title, summary, children }: {
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <article>
      <header className="bg-ros-lime text-ros-forest">
        <div className="mx-auto max-w-3xl px-6 py-10 sm:px-8 sm:py-16">
          <h1 className="font-display text-4xl leading-tight sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">{summary}</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-8 px-6 py-10 sm:px-8 sm:py-14">
        {children}
        <PolicySection title="Contact us">
          <p>
            For questions about this page, email{" "}
            <a
              href="mailto:info@republicofsabjiwala.com"
              className="text-ros-forest underline underline-offset-4 [overflow-wrap:anywhere]"
            >
              info@republicofsabjiwala.com
            </a>.
          </p>
        </PolicySection>
      </div>
    </article>
  );
}

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-2xl leading-tight text-ros-forest sm:text-[28px]">{title}</h2>
      <div className="space-y-3 text-base leading-relaxed">{children}</div>
    </section>
  );
}
