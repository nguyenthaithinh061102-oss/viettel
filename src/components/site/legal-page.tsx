import { SimplePageHero } from "@/components/site/simple-page-hero";
import type { LegalPage as LegalPageData } from "@/lib/content/legal-pages";

type LegalPageProps = {
  page: LegalPageData;
};

export function LegalPageView({ page }: LegalPageProps) {
  return (
    <>
      <SimplePageHero
        title={page.title}
        description={page.description}
        crumbs={[
          { label: "Trang chủ", href: "/" },
          { label: page.title },
        ]}
      />
      <section className="py-14">
        <article className="prose-legal mx-auto w-full max-w-3xl space-y-8 px-4 sm:px-6">
          {page.sections.map((section, index) => (
            <div key={section.heading ?? `section-${index}`} className="space-y-3">
              {section.heading ? (
                <h2 className="text-lg font-semibold tracking-tight text-ink">
                  {section.heading}
                </h2>
              ) : null}
              {section.paragraphs?.map((text) => (
                <p
                  key={text.slice(0, 48)}
                  className="text-sm leading-relaxed text-body"
                >
                  {text}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-body">
                  {section.bullets.map((item) => (
                    <li key={item.slice(0, 48)}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.numbered && section.numbered.length > 0 ? (
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-body">
                  {section.numbered.map((item) => (
                    <li key={item.slice(0, 48)}>{item}</li>
                  ))}
                </ol>
              ) : null}
              {section.paragraphsAfter?.map((text) => (
                <p
                  key={text.slice(0, 48)}
                  className="text-sm leading-relaxed text-body"
                >
                  {text}
                </p>
              ))}
            </div>
          ))}
        </article>
      </section>
    </>
  );
}
