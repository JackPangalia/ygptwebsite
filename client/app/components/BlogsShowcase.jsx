"use client";

import Link from "next/link";
import { Scroller } from "@/components/ui/scroller-1";
import { blogPosts } from "@/app/blog/posts";

function BlogsShowcase() {
  return (
    <section id="blogs" className="showcase-section">
      <div className="showcase-section__rail">
        <span>[ 04 / 05 ]</span>
        <span>Blogs — Notes and thinking</span>
      </div>

      <div
        className="mx-auto grid max-w-[var(--page-max)] items-end gap-10 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.8fr)]"
        style={{ padding: "0 var(--gutter)" }}
      >
        <div className="showcase-section__intro flex flex-col gap-8 reveal">
          <div className="showcase-section__eyebrow">[ Blogs ]</div>
          <h2 className="showcase-section__title text-balance text-3xl font-light tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Writing
          </h2>
          <p className="showcase-section__copy">
            Notes, ideas, and practical thinking from the work we do.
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
            {blogPosts.map(({ slug, title, image }) => (
              <article key={slug} className="showcase-card">
                <div
                  aria-hidden="true"
                  className="showcase-card__bg"
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div aria-hidden="true" className="showcase-card__gradient" />
                <div aria-hidden="true" className="showcase-card__shine" />

                <div className="showcase-card__body">
                  <div>
                    <h3 className="m-0 max-w-[15ch] text-2xl font-light leading-[1.08] tracking-tight text-[var(--text-on-ink)] sm:text-3xl md:text-4xl">
                      {title}
                    </h3>
                  </div>

                  <div className="mt-auto">
                    <Link
                      href={`/blog/${slug}`}
                      className="blog-link-hover showcase-section__eyebrow inline-flex items-center gap-2 border-b border-[var(--hairline-ink)] pb-1.5 text-[var(--text-on-ink)] no-underline"
                    >
                      Read article <span className="arrow">↗</span>
                    </Link>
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

export default BlogsShowcase;
