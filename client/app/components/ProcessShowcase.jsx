"use client";

import { Scroller } from "@/components/ui/scroller-1";

const STEPS = [
  {
    n: "01",
    title: "Find",
    lens: "Clarity",
    body: "Locate the real friction.",
    image: "/process-find-van.png",
  },
  {
    n: "02",
    title: "Frame",
    lens: "Definition",
    body: "Define the job clearly.",
    image: "/process-frame-van.png",
  },
  {
    n: "03",
    title: "Build",
    lens: "Craft",
    body: "Make the useful version.",
    image: "/process-build-van.png",
  },
  {
    n: "04",
    title: "Ship",
    lens: "Launch",
    body: "Launch, learn, refine.",
    image: "/process-ship-van.png",
  },
];

function ProcessShowcase() {
  return (
    <section id="process" className="showcase-section">
      <div className="showcase-section__rail">
        <span>[ 03 / 05 ]</span>
        <span>Process — How we build</span>
      </div>

      <div
        className="mx-auto grid max-w-[var(--page-max)] items-end gap-10 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.8fr)]"
        style={{ padding: "0 var(--gutter)" }}
      >
        <div className="showcase-section__intro flex flex-col gap-8 reveal">
          <div className="showcase-section__eyebrow">[ Process ]</div>
          <h2 className="showcase-section__title text-balance text-3xl font-light tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            How we build
          </h2>
          <p className="showcase-section__copy">
            A compact path from real friction to shipped work.
          </p>
        </div>

        <div className="reveal reveal-delay-1">
          <Scroller
            childrenContainerClassName="gap-4 pb-1 pr-4"
            height="auto"
            overflow="x"
            width="100%"
            withButtons
          >
            {STEPS.map(({ n, title, lens, body, image }) => (
              <article key={n} className="showcase-card">
                <div
                  aria-hidden="true"
                  className="showcase-card__bg"
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div aria-hidden="true" className="showcase-card__gradient" />
                <div aria-hidden="true" className="showcase-card__shine" />

                <div className="showcase-card__body">
                  <div className="showcase-section__eyebrow mb-8 flex justify-between gap-8">
                    <span>[{n}]</span>
                    <span>{lens}</span>
                  </div>

                  <div>
                    <h3 className="mb-3.5 text-3xl font-light tracking-tight sm:text-4xl md:text-5xl">
                      {title}
                    </h3>
                    <p className="showcase-section__copy">{body}</p>
                  </div>
                </div>
              </article>
            ))}
          </Scroller>
        </div>
      </div>
    </section>
  );
}

export default ProcessShowcase;
