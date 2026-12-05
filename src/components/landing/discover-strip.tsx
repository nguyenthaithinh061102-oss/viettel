import { BlurFade } from "@/components/landing/blur-fade";
import { trustPoints } from "@/lib/content/landing";

export function DiscoverStrip() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto grid w-full max-w-[1264px] gap-4 px-5 py-8 md:grid-cols-3 md:gap-6 md:px-12 md:py-10">
        {trustPoints.map((point, index) => (
          <BlurFade key={point.title} delay={0.05 * (index + 1)}>
            <div className="h-full">
              <p className="text-sm font-semibold text-ink sm:text-base">
                {point.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-body">
                {point.description}
              </p>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
