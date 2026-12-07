/**
 * How sprints work — 3-column hairline progression strip, NO boxes.
 */
type Step = {
  number: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Pull Up & Jam",
    description:
      "Jump into live peer-led sessions with zero syllabus fluff—start building from raw curiosity at minute zero.",
  },
  {
    number: "02",
    title: "Unblock With OGs",
    description:
      "Break things, share your screen in Discord, and get unblocked in real time by OGs who have already shipped.",
  },
  {
    number: "03",
    title: "Ship Real Drops",
    description:
      "Build in public, push your working project to open source, and flex what you built with the crew.",
  },
];

export default function HowSprintsWork() {
  return (
    <section className="w-full max-w-7xl mx-auto px-gutter py-space-2xl lg:py-space-3xl">
      <div className="grid grid-cols-1 md:grid-cols-3 border-y border-border-dark divide-y md:divide-y-0 md:divide-x divide-border-dark">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex flex-col gap-space-sm py-space-xl md:py-space-2xl md:px-space-lg lg:px-space-xl md:first:pl-0 md:last:pr-0"
          >
            <span className="font-display-hero text-5xl md:text-6xl text-brand-blue leading-none mb-space-xs">
              {step.number}
            </span>
            <h3 className="font-headline-ui-lg text-headline-ui-lg text-ink">
              {step.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
