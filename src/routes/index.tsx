import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, Mail, MapPin, Clock, Hammer, Home, Building2, Wrench, Droplets, ShieldCheck,
  CheckCircle2, Star, ArrowRight, Facebook, Twitter, Instagram, Linkedin, Menu, X, QrCode, Plus, Minus,
} from "lucide-react";
import logo from "@/assets/roofex-logo.png.asset.json";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import p1 from "@/assets/project1.jpg";
import p2 from "@/assets/project2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Roofex — Roofing & Construction in Bronx, NY" },
      { name: "description", content: "Roofex installs, repairs and inspects residential and commercial roofs across the Bronx, NY. Free estimates." },
      { property: "og:title", content: "Roofex — Roofing & Construction in Bronx, NY" },
      { property: "og:description", content: "Roof installation, repair and inspection for homes and businesses in the Bronx." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "555 5555 5555";
const EMAIL = "info@ourexample.com";
const ADDRESS = "Bronx, NY";
const nav = ["Home", "About", "Services", "Projects", "Team", "Blog", "Contact"];
const socials = [Facebook, Twitter, Instagram, Linkedin];

const services = [
  { icon: Home, t: "Residential Roofing", d: "New roofs and full replacements for houses, built to last through every New York season." },
  { icon: Building2, t: "Commercial Roofing", d: "Flat and low-slope systems for offices, warehouses and multi-family buildings." },
  { icon: Wrench, t: "Roof Repair", d: "Fast fixes for leaks, missing shingles, storm damage and worn flashing." },
  { icon: ShieldCheck, t: "Roof Inspection", d: "Detailed inspections with photos and a clear report before you buy or sell." },
  { icon: Droplets, t: "Gutter Installation", d: "Seamless gutters and downspouts that keep water away from your home." },
  { icon: Hammer, t: "Metal Roofing", d: "Durable standing-seam metal roofs with a clean, modern look." },
];
const projects = [
  { img: p1, t: "Farmhouse Metal Roof", c: "Residential" },
  { img: p2, t: "Office Flat Roof Membrane", c: "Commercial" },
  { img: about, t: "Historic Slate Restoration", c: "Repair" },
  { img: hero, t: "Shingle Replacement", c: "Residential" },
  { img: p2, t: "Warehouse Re-roof", c: "Commercial" },
  { img: p1, t: "Gutter & Trim Upgrade", c: "Gutters" },
];
const steps = [
  ["01", "Free Inspection", "We visit, assess your roof and listen to what you need."],
  ["02", "Clear Estimate", "You get a written quote with materials and timeline."],
  ["03", "Expert Install", "Our certified crew completes the work safely and on time."],
  ["04", "Final Walkthrough", "We clean up, inspect together and hand over your warranty."],
];
const team = [
  ["Marcus Reid", "Founder & CEO"], ["Elena Torres", "Project Manager"],
  ["Darnell Price", "Lead Roofer"], ["Sofia Kim", "Estimator"],
];
const reviews = [
  ["Jordan M.", "Homeowner", "They replaced our whole roof in two days and left the yard spotless. Great communication the whole way."],
  ["Priya S.", "Property Manager", "Roofex handles all our buildings now. Reliable, honest pricing and quick response on repairs."],
  ["Luis R.", "Business Owner", "Our warehouse leak was fixed the same week. Professional crew from start to finish."],
];
const faqs = [
  ["How long does a roof replacement take?", "Most homes are completed in one to three days, depending on size and weather."],
  ["Do you offer free estimates?", "Yes. Inspections and written estimates are always free with no obligation."],
  ["Are you licensed and insured?", "Yes, Roofex is fully licensed and insured for residential and commercial work."],
  ["Do you help with insurance claims?", "We document damage and work with your insurer to make the process easier."],
];
const posts = [
  { img: p1, d: "Oct 02, 2026", t: "5 Signs It's Time to Replace Your Roof" },
  { img: p2, d: "Sep 18, 2026", t: "Flat Roof Maintenance Before Winter" },
  { img: about, d: "Sep 05, 2026", t: "Metal vs. Shingle: Which Roof Is Right for You?" },
];

function Heading({ tag, title, center = true, light = false }: { tag: string; title: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "mx-auto mb-12 max-w-2xl text-center" : "mb-8"}>
      <p className="mb-2 font-semibold uppercase tracking-widest text-primary">— {tag} —</p>
      <h2 className={`text-3xl font-bold md:text-5xl ${light ? "text-secondary-foreground" : ""}`}>{title}</h2>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [faq, setFaq] = useState(0);
  const [filter, setFilter] = useState("All");
  const cats = ["All", "Residential", "Commercial", "Repair", "Gutters"];

  return (
    <div className="font-sans">
      {/* Top bar */}
      <div className="hidden bg-secondary text-sm text-secondary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{ADDRESS}</span>
            <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" />{EMAIL}</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" />Mon – Sat: 8:00 – 18:00</span>
          </div>
          <div className="flex gap-3">{socials.map((I, i) => <a key={i} href="#" aria-label="social"><I className="h-4 w-4 hover:text-primary" /></a>)}</div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a href="#home"><img src={logo.url} alt="Roofex" className="h-12 w-auto" /></a>
          <nav className="hidden gap-7 font-semibold uppercase lg:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-primary">{n}</a>)}
          </nav>
          <a href="#contact" className="hidden bg-primary px-6 py-3 font-semibold uppercase text-primary-foreground hover:opacity-90 lg:inline-block">Get a Quote</a>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="flex flex-col border-t px-6 py-4 font-semibold uppercase lg:hidden">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="py-2">{n}</a>)}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative flex min-h-[85vh] items-center">
        <img src={hero} alt="Roofer installing shingles" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-secondary/70" />
        <div className="relative mx-auto max-w-7xl px-6 text-secondary-foreground">
          <p className="mb-4 font-semibold uppercase tracking-widest text-primary">Trusted Roofing Experts</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">Strong Roofs Built To Protect What Matters</h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">From quick repairs to complete replacements, Roofex delivers quality roofing for homes and businesses across the Bronx.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#services" className="flex items-center gap-2 bg-primary px-8 py-4 font-semibold uppercase text-primary-foreground">Our Services <ArrowRight className="h-4 w-4" /></a>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-2 border-2 border-secondary-foreground px-8 py-4 font-semibold uppercase"><Phone className="h-4 w-4" />{PHONE}</a>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="relative z-10 mx-auto -mt-16 grid max-w-6xl gap-px bg-border px-6 md:grid-cols-3">
        {[["Licensed & Insured", ShieldCheck], ["24/7 Emergency Service", Clock], ["Quality Materials", CheckCircle2]].map(([t, I]: any) => (
          <div key={t} className="flex items-center gap-4 bg-background p-8 shadow-lg">
            <I className="h-10 w-10 text-primary" />
            <div><h3 className="text-xl font-bold">{t}</h3><p className="text-sm text-muted-foreground">Peace of mind on every job.</p></div>
          </div>
        ))}
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <div className="relative">
          <img src={about} alt="Roofing crew at work" loading="lazy" width={1024} height={1152} className="w-full object-cover" />
          <div className="absolute -bottom-6 -right-6 bg-primary p-8 text-primary-foreground">
            <p className="font-display text-5xl font-bold">25+</p><p className="uppercase">Years Experience</p>
          </div>
        </div>
        <div>
          <Heading tag="About Us" title="Your Local Roofing Partner In The Bronx" center={false} />
          <p className="mb-6 text-muted-foreground">Roofex is a family-run roofing company serving New York homeowners and businesses. We combine skilled craftsmanship with honest advice, so you always know what your roof needs and what it will cost.</p>
          <ul className="mb-8 grid gap-3 sm:grid-cols-2">
            {["Certified roofing crew", "Free on-site estimates", "Workmanship warranty", "On-time completion"].map((x) => (
              <li key={x} className="flex items-center gap-2 font-medium"><CheckCircle2 className="h-5 w-5 text-primary" />{x}</li>
            ))}
          </ul>
          <a href="#contact" className="inline-flex items-center gap-2 bg-secondary px-8 py-4 font-semibold uppercase text-secondary-foreground">Learn More <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Heading tag="What We Do" title="Roofing Services We Offer" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: I, t, d }) => (
              <div key={t} className="group bg-background p-8 transition hover:bg-primary hover:text-primary-foreground">
                <I className="mb-6 h-12 w-12 text-primary group-hover:text-primary-foreground" />
                <h3 className="mb-3 text-2xl font-bold">{t}</h3>
                <p className="mb-6 opacity-80">{d}</p>
                <a href="#contact" className="inline-flex items-center gap-2 font-semibold uppercase">Read More <ArrowRight className="h-4 w-4" /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
          {[["1,200+", "Projects Done"], ["950+", "Happy Clients"], ["45", "Expert Workers"], ["25+", "Years in Business"]].map(([n, l]) => (
            <div key={l}><p className="font-display text-5xl font-bold">{n}</p><p className="mt-2 uppercase">{l}</p></div>
          ))}
        </div>
      </section>

      {/* Projects / gallery */}
      <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
        <Heading tag="Our Work" title="Recent Roofing Projects" />
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {cats.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`px-5 py-2 font-semibold uppercase ${filter === c ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{c}</button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter((p) => filter === "All" || p.c === filter).map((p, i) => (
            <div key={i} className="group relative overflow-hidden">
              <img src={p.img} alt={p.t} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-x-4 bottom-4 translate-y-4 bg-background p-5 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-sm font-semibold uppercase text-primary">{p.c}</p><h3 className="text-xl font-bold">{p.t}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary py-24 text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <Heading tag="How We Work" title="Our Simple Process" light />
          <div className="grid gap-8 md:grid-cols-4">
            {steps.map(([n, t, d]) => (
              <div key={n} className="border-t-4 border-primary pt-6">
                <p className="font-display text-5xl font-bold text-primary">{n}</p>
                <h3 className="mt-3 text-2xl font-bold">{t}</h3><p className="mt-2 opacity-75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mx-auto max-w-7xl px-6 py-24">
        <Heading tag="Our Team" title="Meet The Experts" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(([n, r], i) => (
            <div key={n} className="text-center">
              <img src={[about, hero, p1, p2][i]} alt={n} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="bg-muted p-5"><h3 className="text-xl font-bold">{n}</h3><p className="text-primary">{r}</p>
                <div className="mt-3 flex justify-center gap-3">{socials.map((I, k) => <a key={k} href="#" aria-label="social"><I className="h-4 w-4 hover:text-primary" /></a>)}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Heading tag="Testimonials" title="What Our Clients Say" />
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map(([n, r, q]) => (
              <div key={n} className="bg-background p-8">
                <div className="mb-4 flex text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
                <p className="mb-6 italic text-muted-foreground">"{q}"</p>
                <h4 className="text-lg font-bold">{n}</h4><p className="text-sm text-primary">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Quote */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <Heading tag="FAQ" title="Frequently Asked Questions" center={false} />
          {faqs.map(([q, a], i) => (
            <div key={q} className="mb-3 border">
              <button onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between p-5 text-left font-semibold">
                {q}{faq === i ? <Minus className="h-5 w-5 text-primary" /> : <Plus className="h-5 w-5 text-primary" />}
              </button>
              {faq === i && <p className="px-5 pb-5 text-muted-foreground">{a}</p>}
            </div>
          ))}
        </div>
        <div id="contact" className="bg-secondary p-10 text-secondary-foreground">
          <h3 className="mb-6 text-3xl font-bold">Request A Free Quote</h3>
          <form onSubmit={(e) => { e.preventDefault(); alert("Thanks! We'll be in touch soon."); }} className="grid gap-4">
            <input required placeholder="Your Name" className="bg-background p-4 text-foreground" />
            <input required type="email" placeholder="Your Email" className="bg-background p-4 text-foreground" />
            <input placeholder="Phone Number" className="bg-background p-4 text-foreground" />
            <select className="bg-background p-4 text-foreground">{services.map((s) => <option key={s.t}>{s.t}</option>)}</select>
            <textarea rows={4} placeholder="Tell us about your project" className="bg-background p-4 text-foreground" />
            <button className="bg-primary p-4 font-semibold uppercase text-primary-foreground">Send Request</button>
          </form>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Heading tag="Latest News" title="Roofing Tips & Insights" />
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <article key={p.t} className="bg-background">
                <img src={p.img} alt={p.t} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-6"><p className="text-sm text-primary">{p.d}</p><h3 className="my-3 text-xl font-bold">{p.t}</h3>
                  <a href="#" className="inline-flex items-center gap-2 font-semibold uppercase">Read More <ArrowRight className="h-4 w-4" /></a></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-14 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <h2 className="text-3xl font-bold md:text-4xl">Need Roof Repair? Call Us Today!</h2>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3 bg-secondary px-8 py-4 font-semibold uppercase text-secondary-foreground"><Phone className="h-5 w-5" />{PHONE}</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 inline-block bg-background p-3"><img src={logo.url} alt="Roofex" className="h-10 w-auto" /></div>
            <p className="opacity-75">Quality roofing for homes and businesses across the Bronx and greater New York.</p>
            <div className="mt-4 flex gap-3">{socials.map((I, i) => <a key={i} href="#" aria-label="social" className="bg-primary p-2"><I className="h-4 w-4" /></a>)}</div>
          </div>
          <div><h4 className="mb-4 text-xl font-bold">Quick Links</h4>
            <ul className="space-y-2 opacity-75">{nav.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`} className="hover:text-primary">{n}</a></li>)}</ul></div>
          <div><h4 className="mb-4 text-xl font-bold">Contact</h4>
            <ul className="space-y-3 opacity-75">
              <li className="flex gap-2"><MapPin className="h-5 w-5 text-primary" />{ADDRESS}</li>
              <li className="flex gap-2"><Phone className="h-5 w-5 text-primary" />{PHONE}</li>
              <li className="flex gap-2"><Mail className="h-5 w-5 text-primary" />{EMAIL}</li>
            </ul></div>
          <div><h4 className="mb-4 text-xl font-bold">Scan & Follow</h4>
            <a href="#" className="inline-block bg-background p-3"><QrCode className="h-28 w-28 text-foreground" /></a></div>
        </div>
        <div className="border-t border-secondary-foreground/10 py-6 text-center text-sm opacity-60">© 2026 Roofex. All rights reserved.</div>
      </footer>
    </div>
  );
}
