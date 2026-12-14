import type { Faq } from "@/lib/content";

type FaqAccordionProps = {
  items: Faq[];
};

/** Native details/summary — no accordion/base-ui JS on first load. */
export function FaqAccordion({ items }: FaqAccordionProps) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-body">Chưa có câu hỏi trong nhóm này.</p>
    );
  }

  return (
    <div className="rounded-xl border border-line px-4">
      {items.map((item) => (
        <details
          key={item.id}
          className="group border-b border-line last:border-b-0"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-left text-sm font-medium text-ink outline-none marker:content-none [&::-webkit-details-marker]:hidden focus-visible:ring-2 focus-visible:ring-brand/30">
            <span>{item.question}</span>
            <span
              aria-hidden
              className="shrink-0 text-body transition group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <div className="pb-4 text-sm leading-relaxed text-body">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
