import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";

import hotelChelseaAsset from "@/assets/hotel-chelsea.jpg.asset.json";

const hotelChelsea = hotelChelseaAsset.url;

import ugcPoster1 from "@/assets/ugc/ugc-poster-1.jpg.asset.json";
import ugcPoster2 from "@/assets/ugc/ugc-poster-2.jpg.asset.json";
import ugcPoster3 from "@/assets/ugc/ugc-poster-3.jpg.asset.json";
import ugcPoster4 from "@/assets/ugc/ugc-poster-4.jpg.asset.json";
import ugcPoster5 from "@/assets/ugc/ugc-poster-5.jpg.asset.json";
import ugcPoster6 from "@/assets/ugc/ugc-poster-6.jpg.asset.json";
import ugcPoster7 from "@/assets/ugc/ugc-poster-7.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Caitlyn Sottile — Travel & Lifestyle Photography" },
      {
        name: "description",
        content:
          "NYC-based travel, hospitality, and lifestyle photographer creating campaign imagery for hotels, destinations, and brands worldwide.",
      },
      { property: "og:title", content: "Caitlyn Sottile — Travel & Lifestyle Photography" },
      {
        property: "og:description",
        content:
          "NYC-based travel, hospitality, and lifestyle photographer creating campaign imagery for hotels, destinations, and brands worldwide.",
      },
      { property: "og:image", content: hotelChelsea },
      { name: "twitter:image", content: hotelChelsea },
    ],
  }),
  component: Index,
});

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#ugc", label: "UGC" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
];

const tickerItems = [
  "Travel Photography",
  "Hotel & Resort Campaigns",
  "Destination Marketing",
  "Lifestyle Editorial",
  "Beauty & Brand Campaigns",
  "On-Location Photography",
  "NYC-Based · Available Worldwide",
];

const categories = ["All", "Travel & Destination", "Lifestyle & Campaign", "Beauty & Brand"];

type Work = {
  title: string;
  tag: string;
  category: string;
  img?: string;
  placeholder?: string;
  wide?: boolean;
};

const works: Work[] = [
  { title: "Hotel Chelsea — New York", tag: "Travel & Destination", category: "Travel & Destination", img: "/work-hotel-chelsea.jpg", wide: true },
  { title: "KEY Energy — Brand Campaign", tag: "Lifestyle & Campaign", category: "Lifestyle & Campaign", img: "/work-key-energy.jpg" },
  { title: "Lilly Pulitzer — Spring 2025", tag: "Branding Campaign", category: "Lifestyle & Campaign", img: "/work-lilly-spring.jpg" },
  { title: "Mikel Welch x Lincoln Navigator", tag: "Social Campaign", category: "Lifestyle & Campaign", img: "/work-mikel-lincoln.jpg" },
  { title: "Lilly Pulitzer x Hamptons", tag: "Tennis Event", category: "Beauty & Brand", img: "/work-lilly-hamptons.jpg" },
  { title: "Winnie x Catch Catch Creations", tag: "Brand Campaign", category: "Lifestyle & Campaign", img: "/work-winnie-catch.jpg" },
];

const ugcTiles = [
  { video: "/ugc-4.mp4", poster: ugcPoster4.url },
  { video: "/ugc-1.mp4", poster: ugcPoster1.url },
  { video: "/ugc-2.mp4", poster: ugcPoster2.url },
  { video: "/ugc-3.mp4", poster: ugcPoster3.url },
  { video: "/ugc-5.mp4", poster: ugcPoster5.url },
  { video: "/ugc-6.mp4", poster: ugcPoster6.url },
  { video: "/ugc-7.mp4", poster: ugcPoster7.url },
  { video: "/ugc-8.mp4", poster: "" },
];

const services = [
  {
    num: "01",
    title: "Travel & Destination Photography",
    body: "On-location campaign photography for hotels, resorts, tourism boards, and travel brands. I handle the full creative process — from pre-production through final delivery — so you get imagery that actually sells the experience.",
    items: ["Property & lifestyle shoots", "Campaign concepting & art direction", "Available for domestic & international travel"],
  },
  {
    num: "02",
    title: "Lifestyle & Beauty Campaigns",
    body: "Campaign photography for beauty, wellness, and lifestyle brands that need imagery with a point of view. Polished enough for print, authentic enough for social — and always aligned with where your brand is headed.",
    items: ["Creative direction & mood boards", "Model sourcing coordination", "Product, lifestyle & editorial formats", "Social, web & ad deliverables"],
  },
  {
    num: "03",
    title: "Brand Content Retainer",
    body: "For brands that need a consistent visual identity month after month. A retainer gives you priority scheduling, a dedicated creative partner, and content built around your calendar — not retrofitted to it.",
    items: ["Monthly on-location or studio sessions", "Ongoing creative strategy", "Priority turnaround & revisions", "3-month minimum commitment"],
  },
];

const process = [
  { num: "01", title: "Discovery Call", body: "We talk through your brand, campaign goals, timeline, and budget. I'll ask the questions most photographers skip — because I need to understand your audience, not just your aesthetic." },
  { num: "02", title: "Creative Brief", body: "I build a detailed creative brief: mood boards, shot list, location scouting, styling direction, and logistics. You know exactly what we're shooting before we show up anywhere." },
  { num: "03", title: "On-Location Shoot", body: "I handle the full day — direction, timing, talent coordination, and adaptations on the fly. You get the shots on the brief, plus whatever we discover that we didn't plan for." },
  { num: "04", title: "Delivery & Licensing", body: "Edited finals within 2 weeks. One round of revisions included. Files organized by campaign, format, and intended use — ready to hand to your team." },
];

const brands = ["Lincoln", "Tymo", "Jane Win Jewelry", "The Reeds at Shelter Haven", "Lilly Pulitzer"];

function Index() {
  const [filter, setFilter] = useState("All");
  const [scrolled, setScrolled] = useState(false);
  const visibleWorks = filter === "All" ? works : works.filter((w) => w.category === filter);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* NAV */}
      <nav
        className="fixed inset-x-0 top-0 z-50 grid items-center px-6 py-4 transition-all duration-300 md:px-10"
        style={{
          gridTemplateColumns: "1fr auto 1fr",
          background: scrolled ? "color-mix(in oklch, var(--cream) 95%, transparent)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        {/* Left: nav links */}
        <ul className="flex items-center gap-5 md:gap-8">
          {navLinks.map((l) => (
            <li key={l.href} className="hidden sm:block">
              <a
                href={l.href}
                className="eyebrow transition-colors"
                style={{ color: scrolled ? "var(--mid)" : "rgba(245,241,230,0.75)" }}
              >{l.label}</a>
            </li>
          ))}
        </ul>

        {/* Center: logo */}
        <a
          href="#"
          className="justify-self-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1rem",
            letterSpacing: "0.25em",
            fontWeight: 300,
            color: "var(--accent-gold)",
          }}
        >CAITLYN SOTTILE</a>

        {/* Right: inquire */}
        <div className="flex justify-end">
          <a
            href="#contact"
            className="eyebrow px-8 py-2 transition-all duration-300 hover:bg-transparent active:bg-transparent"
            style={{
              backgroundColor: "var(--accent-gold)",
              border: "1px solid var(--accent-gold)",
              color: "var(--dark)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              (e.currentTarget as HTMLElement).style.border = "1px solid white";
              (e.currentTarget as HTMLElement).style.color = "white";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--accent-gold)";
              (e.currentTarget as HTMLElement).style.border = "1px solid var(--accent-gold)";
              (e.currentTarget as HTMLElement).style.color = "var(--dark)";
            }}
            onMouseDown={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              (e.currentTarget as HTMLElement).style.border = "1px solid white";
              (e.currentTarget as HTMLElement).style.color = "white";
            }}
          >Inquire</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative flex min-h-[600px] flex-col items-center justify-center overflow-hidden bg-dark text-center" style={{ height: "100vh" }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        >
          <source src="/hero-video-1.mp4" type="video/mp4" />
          <source src="/hero-video-2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(24,23,15,0.3), rgba(24,23,15,0.55))" }} />
        <div className="relative z-10 px-6">
          <p className="eyebrow mb-7 text-cream/65">Travel · Hospitality · Lifestyle</p>
          <h1 className="mx-auto mb-5 max-w-3xl text-[clamp(2.4rem,5.5vw,5rem)] font-normal leading-[1.08] text-cream">
            Visuals that put<br />
            <em className="italic text-accent-gold">brands in motion.</em>
          </h1>
          <p className="eyebrow mb-10 text-cream/50">Hotels · Destinations · Lifestyle Campaigns</p>
          <a href="#work" className="eyebrow inline-block border border-cream/60 px-8 py-3 text-cream transition-colors hover:border-cream hover:bg-cream/10">View the Work</a>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-cream/10 py-3">
          <div className="flex w-max animate-ticker whitespace-nowrap">
            {[...tickerItems, ...tickerItems].map((t, i) => (
              <span key={i} className="eyebrow px-8 text-cream/35" style={{ letterSpacing: "0.2em" }}>{t}</span>
            ))}
          </div>
        </div>
      </header>

      {/* WORK */}
      <section id="work" className="bg-card px-6 py-20 md:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow mb-3 text-light">Selected Work</div>
            <h2 className="text-[clamp(1.9rem,3.5vw,3.2rem)] font-normal leading-tight">The <em className="italic text-accent-gold">portfolio</em></h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`eyebrow border px-3 py-1.5 transition-colors ${filter === c ? "border-dark bg-dark text-cream" : "border-black/15 text-light hover:border-dark hover:bg-dark hover:text-cream"}`}
                style={{ letterSpacing: "0.12em" }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleWorks.map((w, i) => (
            <article key={i} className={`group relative overflow-hidden bg-secondary ${w.wide ? "lg:col-span-2" : ""}`}>
              <div className={`relative overflow-hidden ${w.wide ? "h-[420px]" : "h-full min-h-[280px]"}`}>
                {w.img ? (
                  <img src={w.img} alt={w.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-6 text-center" style={{ background: "linear-gradient(140deg, oklch(0.91 0.012 90), oklch(0.84 0.012 90))" }}>
                    <span className="eyebrow whitespace-pre-line leading-loose text-light" style={{ letterSpacing: "0.14em" }}>{w.placeholder}</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-5 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: "linear-gradient(transparent, rgba(18,17,10,0.62))" }}>
                  <h3 className="text-sm text-cream">{w.title}</h3>
                  <p className="eyebrow text-cream/65" style={{ letterSpacing: "0.16em" }}>{w.tag}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-9 text-center">
          <a href="#contact" className="eyebrow inline-block border border-dark px-8 py-3 text-dark transition-colors hover:bg-dark hover:text-cream">Commission a Project</a>
        </div>
      </section>

      {/* UGC */}
      <section id="ugc" className="bg-cream px-6 py-20 md:px-10">
        <div className="eyebrow mb-3 text-light">Content Creation</div>
        <h2 className="text-[clamp(1.9rem,3.5vw,3.2rem)] font-normal leading-tight">UGC &amp; <em className="italic text-accent-gold">Social Content</em></h2>
        <p className="mb-10 mt-4 max-w-xl font-sans text-sm leading-relaxed text-light">
          Authentic, scroll-stopping content built for social — from hotel stays and travel campaigns to brand collaborations and lifestyle shoots. Every video is shot and edited with platform performance in mind.
        </p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {ugcTiles.map((tile, i) => (
            <div
              key={i}
              className="group relative aspect-[9/16] overflow-hidden bg-dark"
            >
              <video
                src={tile.video}
                poster={tile.poster}
                muted
                loop
                playsInline
                preload="metadata"
                controls
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-9">
          <a
            href="https://www.tiktok.com/@shopwithcaitlyn"
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow inline-block border border-dark px-8 py-3 text-dark transition-colors hover:bg-dark hover:text-cream"
          >
            View Recent TikToks · @shopwithcaitlyn
          </a>
        </div>

      </section>

      {/* SERVICES */}
      <section id="services" className="bg-dark px-6 py-20 md:px-10">
        <div className="eyebrow mb-3 text-accent-gold/70">What I Do</div>
        <h2 className="mb-10 text-[clamp(1.9rem,3.5vw,3.2rem)] font-normal leading-tight text-cream">Services</h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.num} className="border border-cream/10 p-7">
              <p className="eyebrow mb-3 text-accent-gold">{s.num}</p>
              <h3 className="mb-3 text-lg font-normal leading-snug text-cream">{s.title}</h3>
              <p className="mb-5 font-sans text-sm leading-relaxed text-cream/50">{s.body}</p>
              <ul className="mb-6">
                {s.items.map((it) => (
                  <li key={it} className="border-b border-cream/5 py-1.5 font-sans text-sm text-cream/40 before:content-['—_']">{it}</li>
                ))}
              </ul>
              <a href="#contact" className="eyebrow border-b border-accent-gold/30 pb-1 text-accent-gold transition-colors hover:border-accent-gold" style={{ letterSpacing: "0.18em" }}>Inquire</a>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-card px-6 py-20 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[420px_1fr] lg:gap-20">
          <div className="aspect-[3/4] max-w-md overflow-hidden">
            <img src="/headshot.jpg" alt="Caitlyn Sottile" className="h-full w-full object-cover object-top" />
          </div>
          <div>
            <div className="eyebrow mb-3 text-light">About</div>
            <h2 className="mb-6 text-[clamp(1.9rem,3.5vw,3.2rem)] font-normal leading-tight">More than <em className="italic text-accent-gold">a camera</em></h2>
            <p className="mb-4 font-sans text-sm leading-loose text-mid">I'm a New York-based photographer and creative director available for on-location work worldwide. I specialize in travel, hospitality, and lifestyle imagery — the kind that makes someone want to book a trip, buy the product, or live differently.</p>
            <p className="mb-4 font-sans text-sm leading-loose text-mid">My background in creative direction means I don't just show up and shoot. I help brands figure out what story to tell before the camera comes out — and how to make sure every frame earns its place in the campaign.</p>
            <div className="my-7 flex gap-10">
              {[["50+", "Brand campaigns"], ["15+", "Destinations shot"], ["NYC", "Based · travels globally"]].map(([n, l]) => (
                <div key={l}>
                  <span className="block text-4xl font-normal leading-none">{n}</span>
                  <span className="eyebrow mt-1 block text-light" style={{ letterSpacing: "0.16em" }}>{l}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-black/10 pt-7">
              <p className="eyebrow mb-4 text-light" style={{ letterSpacing: "0.2em" }}>Trusted by travel brands, hospitality partners, and lifestyle campaigns</p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                {brands.map((b) => (
                  <span key={b} className="font-sans text-sm font-bold uppercase tracking-wide text-mid">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <div className="border-y border-black/10 bg-cream px-6 py-16 text-center md:px-10">
        <blockquote className="mx-auto mb-5 max-w-2xl text-[clamp(1.05rem,2.2vw,1.4rem)] italic leading-relaxed text-dark">
          "Caitlyn brought an editorial sensibility we hadn't seen from any other photographer we'd worked with. The imagery exceeded what we briefed — and performed far beyond what we expected."
        </blockquote>
        <cite className="eyebrow text-light not-italic" style={{ letterSpacing: "0.2em" }}>— Lilly Pulitzer · Campaign Launch</cite>
      </div>

      {/* PROCESS */}
      <section id="process" className="bg-card px-6 py-20 md:px-10">
        <div className="eyebrow mb-3 text-light">How It Works</div>
        <h2 className="mb-10 text-[clamp(1.9rem,3.5vw,3.2rem)] font-normal leading-tight">The <em className="italic text-accent-gold">process</em></h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p) => (
            <div key={p.num} className="border-t-2 border-accent-gold pt-5">
              <p className="eyebrow mb-2 text-accent-gold">{p.num}</p>
              <h3 className="mb-2 text-base font-normal">{p.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-mid">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-dark px-6 py-20 md:px-10">
        <div className="eyebrow mb-3 text-accent-gold/70">Get in Touch</div>
        <div className="max-w-xl">
          <h2 className="mb-5 text-[clamp(1.9rem,3.5vw,3.2rem)] font-normal leading-tight text-cream">Let's plan <em className="italic text-accent-gold">your shoot.</em></h2>
          <p className="mb-8 font-sans text-sm leading-relaxed text-cream/50">For campaign inquiries, partnership rates, and availability — reach out directly and I'll be in touch within 48 hours.</p>
          <div className="mb-8 space-y-4">
            <div>
              <strong className="eyebrow mb-1 block font-normal text-accent-gold" style={{ letterSpacing: "0.18em" }}>Email</strong>
              <span className="font-sans text-sm text-cream/75">caitlynsottile@gmail.com</span>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-12">
              <div>
                <strong className="eyebrow mb-1 block font-normal text-accent-gold" style={{ letterSpacing: "0.18em" }}>Based in</strong>
                <span className="font-sans text-sm text-cream/75">New York City · Available Worldwide</span>
              </div>
              <div>
                <strong className="eyebrow mb-1 block font-normal text-accent-gold" style={{ letterSpacing: "0.18em" }}>Response time</strong>
                <span className="font-sans text-sm text-cream/75">Within 48 hours</span>
              </div>
            </div>
          </div>
          <a href="mailto:caitlynsottile@gmail.com" className="eyebrow inline-block border border-accent-gold bg-accent-gold px-8 py-3 text-dark transition-colors hover:bg-accent-gold/80">Email to Inquire</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-cream/5 bg-dark px-6 py-6 md:px-10">
        <p className="font-sans text-xs text-cream/25">© 2026 Caitlyn Sottile. All rights reserved.</p>
        <ul className="flex flex-wrap gap-5">
          {[...navLinks, { href: "#contact", label: "Contact" }, { href: "https://instagram.com", label: "Instagram" }].map((l) => (
            <li key={l.label}>
              <a href={l.href} className="eyebrow text-cream/35 transition-colors hover:text-cream/75" style={{ letterSpacing: "0.14em" }}>{l.label}</a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
