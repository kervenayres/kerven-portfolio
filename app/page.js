"use client";

import { useState, useEffect, useRef } from "react";
import { t, tools, services, contact, shorts, longform } from "./content";

/* ---------- Small helpers ---------- */

function pick(val, lang) {
  return typeof val === "object" && val !== null ? val[lang] : val;
}

function useReveal() {
  useEffect(() => {
    document.body.classList.add("js-ready");
    const els = Array.from(document.querySelectorAll(".reveal"));

    // Reveal anything already within/above the viewport right away.
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add("in");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

/* Scroll-driven playhead — the signature element */
function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}

/* ---------- Components ---------- */

function LangToggle({ lang, setLang }) {
  return (
    <div className="flex items-center gap-1 text-xs font-semibold">
      <button
        onClick={() => setLang("pt")}
        className={`px-2 py-1 rounded transition ${
          lang === "pt" ? "bg-amber text-ink" : "text-mist hover:text-chalk"
        }`}
        aria-pressed={lang === "pt"}
      >
        PT
      </button>
      <span className="text-line">/</span>
      <button
        onClick={() => setLang("en")}
        className={`px-2 py-1 rounded transition ${
          lang === "en" ? "bg-amber text-ink" : "text-mist hover:text-chalk"
        }`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}

function Nav({ lang, setLang, tr }) {
  const [open, setOpen] = useState(false);
  const items = [
    ["about", tr.nav.about],
    ["tools", tr.nav.tools],
    ["shorts", tr.nav.shorts],
    ["longform", tr.nav.longform],
    ["contact", tr.nav.contact],
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-ink/80 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-800 tracking-tight text-chalk text-lg">
          KERVEN<span className="text-amber">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-mist">
          {items.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hover:text-chalk transition">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangToggle lang={lang} setLang={setLang} />
          <button
            className="md:hidden text-chalk"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-line bg-graphite px-5 py-4 flex flex-col gap-4 text-mist">
          {items.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="hover:text-chalk transition"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="tab-eyebrow text-xs font-semibold text-amber uppercase">
        {children}
      </span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

function Hero({ tr }) {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center pt-16">
      <div className="mx-auto max-w-6xl px-5 w-full">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 mb-8 text-xs font-semibold tracking-[0.25em] text-amber">
            <span className="h-2 w-2 rounded-full bg-amber animate-pulse" />
            {tr.openToWork}
          </div>
          <p className="text-mist text-sm md:text-base mb-3 tracking-wide">
            {tr.role} · {tr.heroSub}
          </p>
          <h1 className="font-display font-900 leading-[0.85] text-chalk tracking-tight text-[19vw] md:text-[13rem]">
            {tr.heroLine1}
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #F5A623" }}>
              {tr.heroLine2}
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-mist leading-relaxed">{tr.heroDesc}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#shorts"
              className="px-6 py-3 bg-amber text-ink font-semibold rounded hover:bg-gold transition"
            >
              {tr.ctaWork}
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-line text-chalk font-semibold rounded hover:border-amber transition"
            >
              {tr.ctaContact}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 w-full mt-16">
        <div className="flex items-center gap-3 text-mist text-xs uppercase tracking-[0.3em]">
          <span className="rotate-90 inline-block">↓</span>
          {tr.scroll}
        </div>
      </div>
    </section>
  );
}

function About({ tr }) {
  return (
    <section id="about" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>{tr.aboutEyebrow}</Eyebrow>
        <h2 className="reveal font-display font-800 text-chalk text-4xl md:text-6xl leading-[0.95] tracking-tight mb-14">
          {tr.aboutTitle1}
          <br />
          <span className="text-amber">{tr.aboutTitle2}</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line mb-16 reveal">
          {tr.stats.map((s, i) => (
            <div key={i} className="bg-graphite p-6">
              <div className="font-display font-800 text-3xl md:text-4xl text-gold">{s.n}</div>
              <div className="text-mist text-xs mt-2 uppercase tracking-wide">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-mist leading-relaxed reveal">
          <p>{tr.aboutP1}</p>
          <p>{tr.aboutP2}</p>
          <p>{tr.aboutP3}</p>
        </div>
      </div>
    </section>
  );
}

function Tools({ tr, lang }) {
  return (
    <section id="tools" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>{tr.toolsEyebrow}</Eyebrow>
        <h2 className="reveal font-display font-800 text-chalk text-4xl md:text-5xl tracking-tight mb-3">
          {tr.toolsTitle}
        </h2>
        <p className="reveal text-mist mb-12 max-w-2xl">{tr.toolsSub}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool, i) => (
            <div key={i} className="reveal clip-frame rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-amber">
                  {pick(tool.kind, lang)}
                </span>
                <span className="text-2xl text-volt">{tool.icon}</span>
              </div>
              <h3 className="font-display font-700 text-chalk text-xl mb-1">
                {pick(tool.name, lang)}
              </h3>
              <p className="text-mist text-sm mb-3">{pick(tool.sub, lang)}</p>
              <p className="text-mist/80 text-sm leading-relaxed">{pick(tool.desc, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shorts({ tr, lang }) {
  return (
    <section id="shorts" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>{tr.shortsEyebrow}</Eyebrow>
        <h2 className="reveal font-display font-800 text-chalk text-4xl md:text-5xl tracking-tight mb-3">
          {tr.shortsTitle}
        </h2>
        <p className="reveal text-mist mb-12 max-w-2xl">{tr.shortsSub}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {shorts.map((v) => (
            <div key={v.id} className="reveal clip-frame rounded-lg overflow-hidden">
              <div className="relative w-full" style={{ aspectRatio: "9 / 16" }}>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={`Short ${v.id}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-4 py-3 text-xs text-mist tracking-wide">
                {pick(v.tag, lang)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Longform({ tr, lang }) {
  return (
    <section id="longform" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>{tr.longEyebrow}</Eyebrow>
        <h2 className="reveal font-display font-800 text-chalk text-4xl md:text-5xl tracking-tight mb-3">
          {tr.longTitle}
        </h2>
        <p className="reveal text-mist mb-12 max-w-2xl">{tr.longSub}</p>
        <div className="grid md:grid-cols-2 gap-6">
          {longform.map((v) => (
            <div key={v.id} className="reveal clip-frame rounded-lg overflow-hidden">
              <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={`Video ${v.id}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-4 py-3 text-sm text-mist tracking-wide">
                {pick(v.tag, lang)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ tr, lang }) {
  const waText =
    lang === "pt"
      ? "Olá Kerven! Vi seu portfólio e gostaria de conversar sobre um projeto."
      : "Hi Kerven! I saw your portfolio and would like to discuss a project.";
  const waLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(waText)}`;

  return (
    <section id="contact" className="py-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>{tr.contactEyebrow}</Eyebrow>
        <h2 className="reveal font-display font-900 text-chalk text-5xl md:text-7xl leading-[0.9] tracking-tight mb-6">
          {tr.contactTitle1}
          <br />
          <span className="text-amber">{tr.contactTitle2}</span>
        </h2>
        <p className="reveal text-mist max-w-xl leading-relaxed mb-8">{tr.contactDesc}</p>

        <div className="reveal flex flex-wrap gap-2 mb-12">
          {services[lang].map((s) => (
            <span
              key={s}
              className="px-3 py-1.5 border border-line rounded-full text-xs text-mist tracking-wide"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="reveal grid sm:grid-cols-3 gap-4">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-frame rounded-lg p-5 group"
          >
            <div className="text-xs text-amber tracking-[0.2em] mb-2">WHATSAPP</div>
            <div className="text-chalk font-semibold group-hover:text-amber transition">
              {contact.whatsappDisplay}
            </div>
          </a>
          <a href={`mailto:${contact.email}`} className="clip-frame rounded-lg p-5 group">
            <div className="text-xs text-amber tracking-[0.2em] mb-2">E-MAIL</div>
            <div className="text-chalk font-semibold group-hover:text-amber transition break-all">
              {contact.email}
            </div>
          </a>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-frame rounded-lg p-5 group"
          >
            <div className="text-xs text-amber tracking-[0.2em] mb-2">INSTAGRAM</div>
            <div className="text-chalk font-semibold group-hover:text-amber transition">
              {contact.instagramHandle}
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({ tr }) {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto max-w-6xl px-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="font-display font-800 text-chalk tracking-tight">
          KERVEN AYRES
        </div>
        <div className="text-mist text-xs tracking-[0.2em] uppercase">
          {tr.footerRole}
        </div>
        <div className="text-mist text-xs tracking-wide">
          © {new Date().getFullYear()} Kerven Ayres
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */

export default function Page() {
  const [lang, setLang] = useState("pt");
  const tr = t[lang];
  const progress = useScrollProgress();
  useReveal();

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return (
    <main className="relative">
      {/* Fixed editing timeline — the signature element */}
      <div className="fixed bottom-0 inset-x-0 z-40 px-5 pb-3 pointer-events-none">
        <div className="mx-auto max-w-6xl">
          <div className="timeline-track" style={{ "--progress": `${progress}%` }}>
            <div className="playhead-marker" style={{ "--progress": `${progress}%` }} />
          </div>
        </div>
      </div>

      <Nav lang={lang} setLang={setLang} tr={tr} />
      <Hero tr={tr} />
      <About tr={tr} />
      <Tools tr={tr} lang={lang} />
      <Shorts tr={tr} lang={lang} />
      <Longform tr={tr} lang={lang} />
      <Contact tr={tr} lang={lang} />
      <Footer tr={tr} />
    </main>
  );
}
