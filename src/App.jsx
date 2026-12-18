import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, MapPin, ArrowUpRight, Send } from "lucide-react";
import { me, experience, stats, skills, education, fallbackProjects as projects } from "./data.js";
import { Sticker, Burst, Smiley, Pickle, Sparkle, Squiggle, Arrow, Tag } from "./Props.jsx";

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay }}>{children}</motion.div>
);

const Heading = ({ id, children, color = "bg-sun" }) => (
  <Reveal><h2 id={id} className="scroll-mt-28 mb-8 inline-block -rotate-1 rounded-xl border-[3px] border-ink px-4 py-1 font-display text-4xl font-extrabold shadow-[5px_5px_0_#111] sm:text-5xl"
    style={{ backgroundColor: { "bg-sun": "#FFD43B", "bg-sky": "#7CC6FE", "bg-bubble": "#FFB3D9", "bg-pickle": "#A5D65B", "bg-grape": "#C6A6FF" }[color] }}>{children}</h2></Reveal>
);

function Nav() {
  const links = ["about", "experience", "projects", "skills", "contact"];
  return (
    <header className="sticky top-3 z-50 mx-auto mt-3 flex max-w-5xl items-center justify-between px-4">
      <a href="#top" className="brut flex items-center gap-2 bg-pickle px-3 py-1.5 font-display text-xl font-extrabold !shadow-[4px_4px_0_#111]">vks<span className="text-tomato">.</span></a>
      <nav className="brut hidden gap-1 bg-white px-2 py-1.5 text-sm font-bold !shadow-[4px_4px_0_#111] sm:flex">
        {links.map((l) => <a key={l} href={`#${l}`} className="rounded-lg px-3 py-1 capitalize hover:bg-sun">{l}</a>)}
      </nav>
      <a href="#contact" className="btn bg-tomato text-white">Hire me</a>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-14 md:grid-cols-[1.3fr_1fr]">
      <Sticker className="left-[46%] top-2 hidden md:block" rot={10}><Smiley size={64} /></Sticker>
      <Sticker className="-top-1 right-4 hidden md:block" rot={-8}><Burst text="open to work!" size={125} fill="#FFB3D9" /></Sticker>
      <Sticker className="bottom-6 left-[42%] hidden md:block" rot={-10}><Sparkle size={46} /></Sticker>
      <div>
        <Reveal>
          <Tag color="bg-sky" className="mb-5 inline-block -rotate-2">👋 hey, I'm</Tag>
          <h1 className="font-display text-6xl font-extrabold leading-[0.95] sm:text-7xl">{me.name}</h1>
          <div className="mt-4"><Squiggle w={150} color="#FF6B57" /></div>
          <p className="mt-4 flex items-center gap-2 text-lg font-semibold"><span className="rounded-md bg-sun px-2 py-0.5">{me.role}</span><MapPin size={16} />{me.location}</p>
          <p className="mt-4 max-w-md text-lg text-ink/80">{me.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-pickle">See my work <ArrowUpRight size={16} /></a>
            <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn bg-white !px-3"><Github size={18} /></a>
            <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn bg-sky !px-3"><Linkedin size={18} /></a>
            <a href={`mailto:${me.email}`} aria-label="Email" className="btn bg-bubble !px-3"><Mail size={18} /></a>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.1} className="relative mx-auto w-full max-w-xs">
        <div className="brut rotate-3 bg-white p-3 pb-6">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border-[3px] border-ink bg-grape">
            <span className="font-display text-8xl font-extrabold">VK</span>
            <div className="absolute -bottom-3 -right-2 rotate-12"><Pickle size={64} /></div>
          </div>
          <p className="mt-3 text-center font-hand text-3xl font-bold">full stack &amp; fun ✌️</p>
        </div>
        <div className="absolute -left-12 bottom-4 hidden rotate-[-8deg] md:block"><Arrow size={80} /></div>
      </Reveal>
    </section>
  );
}

function Marquee() {
  const items = Object.values(skills).flat();
  const row = [...items, ...items];
  return (
    <div className="-rotate-1 overflow-hidden border-y-[3px] border-ink bg-sun py-3">
      <div className="marquee">
        {row.concat(row).map((s, i) => <span key={i} className="mx-5 flex items-center gap-10 whitespace-nowrap font-display text-2xl font-extrabold">{s}<span className="text-tomato">✦</span></span>)}
      </div>
    </div>
  );
}

const Stats = () => (
  <section className="mx-auto grid max-w-5xl grid-cols-3 gap-4 px-4 py-16">
    {stats.map((s, i) => (
      <Reveal key={s.label} delay={i * 0.08}>
        <div className={`brut p-4 text-center ${["bg-pickle rotate-[-2deg]", "bg-sky rotate-[1.5deg]", "bg-bubble rotate-[-1deg]"][i]}`}>
          <div className="font-display text-4xl font-extrabold sm:text-5xl">{s.value}</div>
          <div className="mt-1 text-xs font-bold sm:text-sm">{s.label}</div>
        </div>
      </Reveal>
    ))}
  </section>
);

const About = () => (
  <section className="relative mx-auto max-w-5xl px-4 py-8">
    <Heading id="about" color="bg-bubble">About me</Heading>
    <Sticker className="-top-2 right-6 hidden sm:block" rot={12}><Sparkle size={56} fill="#7CC6FE" /></Sticker>
    <Reveal><div className="brut space-y-4 bg-white p-6 text-lg sm:p-8">{me.about.map((p) => <p key={p}>{p}</p>)}</div></Reveal>
  </section>
);

const Experience = () => (
  <section className="relative mx-auto max-w-5xl px-4 py-12">
    <Heading id="experience" color="bg-sky">Experience</Heading>
    {experience.map((e) => (
      <Reveal key={e.company}>
        <div className="brut overflow-hidden bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-ink bg-grape px-6 py-4">
            <h3 className="font-display text-2xl font-extrabold">{e.role} <span className="font-semibold">@ {e.company}</span></h3>
            <span className="rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-bold">{e.period}</span>
          </div>
          <ul className="space-y-3 p-6 sm:p-8">
            {e.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-1 text-tomato">✦</span><span>{p}</span></li>)}
          </ul>
          <div className="flex flex-wrap gap-2 border-t-[3px] border-ink bg-cream px-6 py-4">{e.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        </div>
      </Reveal>
    ))}
  </section>
);

const Projects = () => (
  <section className="relative mx-auto max-w-5xl px-4 py-12">
    <Heading id="projects" color="bg-pickle">Projects</Heading>
    <Sticker className="-top-4 right-2 hidden sm:block" rot={-6}><Pickle size={56} /></Sticker>
    <div className="grid gap-8 md:grid-cols-2">
      {projects.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.08}>
          <motion.article whileHover={{ rotate: 0, y: -6 }} style={{ rotate: i % 2 ? 1.5 : -1.5 }}
            className={`brut flex h-full flex-col p-6 ${i % 2 ? "bg-sky" : "bg-bubble"}`}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl font-extrabold leading-tight">{p.title}</h3>
              <div className="flex shrink-0 gap-2">
                {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" aria-label="Source code" className="rounded-lg border-2 border-ink bg-white p-1.5 hover:bg-sun"><Github size={18} /></a>}
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live site" className="rounded-lg border-2 border-ink bg-white p-1.5 hover:bg-sun"><ExternalLink size={18} /></a>}
              </div>
            </div>
            <p className="mt-3 font-medium">{p.blurb}</p>
            <ul className="mt-3 flex-1 space-y-2 text-sm">{p.bullets.map((b) => <li key={b} className="flex gap-2"><span>✦</span>{b}</li>)}</ul>
            <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </motion.article>
        </Reveal>
      ))}
    </div>
  </section>
);

const Skills = () => (
  <section className="mx-auto max-w-5xl px-4 py-12">
    <Heading id="skills" color="bg-sun">Skills</Heading>
    <div className="grid gap-5 sm:grid-cols-2">
      {Object.entries(skills).map(([g, items], i) => (
        <Reveal key={g} delay={i * 0.06}>
          <div className={`brut h-full p-5 ${["bg-pickle", "bg-sky", "bg-bubble", "bg-grape"][i]}`}>
            <h3 className="mb-3 font-display text-xl font-extrabold">{g}</h3>
            <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </div>
        </Reveal>
      ))}
    </div>
    <h3 className="mb-4 mt-12 font-display text-3xl font-extrabold">Education 🎓</h3>
    <div className="grid gap-4 sm:grid-cols-3">
      {education.map((e) => (
        <Reveal key={e.school}><div className="brut h-full bg-white p-4"><div className="font-display text-lg font-extrabold leading-tight">{e.school}</div><div className="mt-1 text-sm font-medium">{[e.degree, e.note].filter(Boolean).join(" · ")}</div><div className="mt-2 inline-block rounded-full border-2 border-ink bg-sun px-2 text-xs font-bold">{e.year}</div></div></Reveal>
      ))}
    </div>
  </section>
);

function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const s = encodeURIComponent(`Portfolio message from ${f.name}`);
    const b = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${me.email}?subject=${s}&body=${b}`;
  };
  const input = "w-full rounded-xl border-[3px] border-ink bg-white px-4 py-3 text-sm font-medium outline-none focus:bg-sun/30";
  return (
    <section className="relative mx-auto max-w-5xl px-4 pb-20 pt-12">
      <Sticker className="-top-6 left-4 hidden sm:block" rot={-10}><Smiley size={60} /></Sticker>
      <Sticker className="-top-4 right-8 hidden sm:block" rot={8}><Burst text="say hi!" size={100} fill="#7CC6FE" /></Sticker>
      <Reveal>
        <form id="contact" onSubmit={submit} className="brut scroll-mt-28 space-y-4 bg-tomato p-6 sm:p-10">
          <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">Let's build something fun.</h2>
          <p className="font-medium text-white">Open to SDE-1 and full stack roles. Fill this in (it opens your email app) or write to <a className="underline" href={`mailto:${me.email}`}>{me.email}</a>.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={input} placeholder="Your name" required value={f.name} onChange={set("name")} />
            <input className={input} type="email" placeholder="Your email" required value={f.email} onChange={set("email")} />
          </div>
          <textarea className={input} rows={4} placeholder="Say something nice…" required value={f.message} onChange={set("message")} />
          <button className="btn bg-sun"><Send size={16} /> Send it</button>
        </form>
      </Reveal>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Nav /><Hero /><Marquee /><Stats /><About /><Experience /><Projects /><Skills /><Contact />
      <footer className="border-t-[3px] border-ink bg-ink py-6 text-center text-sm font-semibold text-cream">© {new Date().getFullYear()} {me.name} · made with ❤️ and a little pickle juice</footer>
    </>
  );
}
