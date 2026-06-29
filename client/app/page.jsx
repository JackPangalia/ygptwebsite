"use client";
import { useEffect } from "react";
import SmoothScrollHero from "@/components/ui/smooth-scroll-hero";
import InteractivePortfolioSelector from "@/components/ui/interactive-portfolio-selector";
import ServicesShowcase from "./components/ServicesShowcase";
import ProcessShowcase from "./components/ProcessShowcase";
import BlogsShowcase from "./components/BlogsShowcase";
import SiteHeader from "./components/SiteHeader";
import { portfolioProjects } from "./portfolio/projects";

export default function HomePage() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      document.documentElement.classList.toggle(
        "is-scrolled",
        window.scrollY > 48
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <SiteHeader />

      {/* ── HERO ── */}
      <SmoothScrollHero id="hero" scrollHeight={900}>
        <div className="hero-lockup">
          <div className="hero-lockup__eyebrow">
            <span>[ 00 / 05 ]</span>
            <span className="dot" aria-hidden="true" />
            <span>Studio — Centonis</span>
          </div>
          <h1 className="hero-lockup__title">
            Websites and software that <em>do the work</em>.
          </h1>
          <p className="hero-lockup__copy">
            A design and engineering studio building high-performance websites, intelligent chatbots, and custom software for ambitious brands.
          </p>
          <div className="hero-lockup__actions">
            <a href="#contact" className="hero-cta hero-cta--primary">
              Contact <span className="arrow">↗</span>
            </a>
            <a href="#services" className="hero-cta hero-cta--secondary">
              Services <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </SmoothScrollHero>

      <ServicesShowcase />

      <section id="selected-work" className="work-section">
        <div className="showcase-section__rail">
          <span>[ 02 / 05 ]</span>
          <span>Work — Selected launches</span>
        </div>

        <div className="container">
          <div className="work-section__intro flex flex-col gap-8 reveal">
            <div className="showcase-section__eyebrow">[ Work ]</div>
            <h2 className="work-section__title text-balance text-3xl font-light tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              A closer look at what the work becomes.
            </h2>
            <p className="showcase-section__copy">
              Real screens from recent sites, presented as live surfaces instead
              of flat thumbnails.
            </p>
          </div>
          <div className="reveal reveal-delay-1">
            <InteractivePortfolioSelector projects={portfolioProjects} />
          </div>
        </div>
      </section>

      <ProcessShowcase />

      <BlogsShowcase />

      {/* ── VENTURES ── */}
      <section id="ventures" className="ventures-section">
        <div className="container">
          <div className="section-header">
            <div className="num">[ 05 / 05 ]</div>
            <div className="label">Ventures — What we build internally</div>
          </div>
          <div className="ventures-grid">
            <div className="reveal">
              <div className="eyebrow" style={{ marginBottom: "20px" }}>[ Ventures ]</div>
              <div className="ventures-title ventures-title--sm">
                We also build <em>our own</em>.
              </div>
            </div>
            <div className="ventures-body reveal reveal-delay-1">
              <p>
                Alongside client work, Centonis builds and operates its own software products — quiet bets, built with the same standard.
              </p>
              <a href="/ventures" className="ventures-link">
                Learn more <span className="arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-eyebrow eyebrow reveal">[ Contact ]</div>
          <div className="contact-big reveal">
            Have something worth <em>building</em>?
          </div>
          <div className="contact-row reveal reveal-delay-1">
            <a
              href="mailto:centonisai@gmail.com"
              className="cta-pill"
            >
              centonisai@gmail.com <span className="arrow">↗</span>
            </a>
            <span className="contact-note">Currently taking on select projects.</span>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <h5>Centonis</h5>
              <p style={{ fontSize: "15px", color: "var(--muted-ink)", maxWidth: "40ch", lineHeight: 1.5 }}>
                A studio designing and building websites, chatbots, and custom software.
              </p>
            </div>
            <div>
              <h5>Site</h5>
              <ul>
                <li><a href="#services">Services</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="/portfolio">Portfolio</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="#ventures">Ventures</a></li>
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <ul>
                <li><a href="mailto:centonisai@gmail.com">centonisai@gmail.com</a></li>
                <li><a href="#">Vancouver, BC</a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div>© 2024–2026 Centonis</div>
            <div>Vancouver · 49.2827° N / 123.1207° W</div>
          </div>
        </div>
      </footer>
    </>
  );
}
