"use client";

import { useMemo, useState } from "react";
import { ThreeCellScene } from "./components/motion-system";
import {
  ArrowRight, Atom, BookOpen, Brain, Check, ChevronDown, CircleHelp,
  Dna, FlaskConical, GraduationCap, Leaf, Menu, Microscope, Play,
  Search, Sparkles, Sprout, X, Zap
} from "lucide-react";

const chapters = [
  { n: 1, slug: "science-of-biology", title: "The Science of Biology", topics: 8, icon: Microscope, color: "mint", desc: "Discover biology, scientific thinking and how biological investigations work." },
  { n: 2, slug: "biodiversity", title: "Biodiversity", topics: 8, icon: Sprout, color: "lime", desc: "Explore the variety of life and the systems used to classify organisms." },
  { n: 3, slug: "the-cell", title: "The Cell", topics: 5, icon: Atom, color: "blue", desc: "Enter the cell and explore its structures, functions and specialization." },
  { n: 4, slug: "cell-cycle", title: "Cell Cycle", topics: 4, icon: Dna, color: "violet", desc: "Understand the cell cycle, mitosis, meiosis and their differences." },
  { n: 5, slug: "tissues-organs-systems", title: "Tissues, Organs, and Organ Systems", topics: 4, icon: Brain, color: "peach", desc: "Connect cells into tissues, organs and complete living systems." },
  { n: 6, slug: "biomolecules", title: "Biomolecules", topics: 6, icon: FlaskConical, color: "blue", desc: "Meet the molecules that build and power living organisms." },
  { n: 7, slug: "enzymes", title: "Enzymes", topics: 5, icon: Zap, color: "lime", desc: "Explore biological catalysts and the factors that affect their activity." },
  { n: 8, slug: "bioenergetics", title: "Bioenergetics", topics: 3, icon: Sparkles, color: "peach", desc: "Follow energy through ATP, photosynthesis and cellular respiration." },
  { n: 9, slug: "plant-physiology", title: "Plant Physiology", topics: 8, icon: Leaf, color: "mint", desc: "Investigate plant nutrition, transport, gas exchange and osmosis." },
  { n: 10, slug: "reproduction-in-plants", title: "Reproduction in Plants", topics: 3, icon: Sprout, color: "violet", desc: "Explore asexual and sexual reproduction in plants." },
  { n: 11, slug: "biostatistics", title: "Biostatistics", topics: 3, icon: Atom, color: "blue", desc: "Use mean, median, mode and bar charts to understand biological data." },
];

const experiences = [
  { tag: "3D VISUAL LAB", title: "Step inside a cell", desc: "Explore cell structures through a guided visual model.", icon: Atom, tone: "lab-green", label: "CELL EXPLORER" },
  { tag: "ANIMATION STUDIO", title: "Watch cell division unfold", desc: "Learn the stages of mitosis and meiosis step by step.", icon: Dna, tone: "lab-blue", label: "CELL CYCLE" },
  { tag: "CONCEPT EXPLORER", title: "Make complex ideas clear", desc: "Connect scientific ideas with simple explanations.", icon: Brain, tone: "lab-violet", label: "LEARN VISUALLY" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All chapters");
  const [mobileMenu, setMobileMenu] = useState(false);
  const filtered = useMemo(() => chapters.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase()) &&
    (activeFilter === "All chapters" || (activeFilter === "Visual chapters" && [3,4,7,8,9,10].includes(c.n)))
  ), [query, activeFilter]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="BIOVERSE home">
          <span className="brand-mark"><Dna size={23} strokeWidth={2.2} /></span>
          <span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span>
        </a>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a className="nav-active" href="#chapters">Learn</a>
          <a href="#experiences">Visual Lab</a>
          <a href="/practice">Practice</a>
          <a href="/revision">Revision</a>
          <a href="/tutor">AI Tutor</a>
          <a href="/progress">Progress</a>
        </nav>
        <div className="top-actions">
          <a className="quiet-link" href="#chapters">Explore chapters</a>
          <a className="button button-dark button-small" href="#chapters">Start learning <ArrowRight size={15}/></a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> YOUR BIOLOGY LEARNING SPACE <span className="eyebrow-line"/></div>
          <h1>Biology is more<br/>than <em>memorizing.</em></h1>
          <p className="hero-sub">Understand the science of life. Explore ideas visually, learn at your own pace, and make every concept click.</p>
          <div className="hero-actions">
            <a className="button button-green" href="#chapters">Explore the chapters <ArrowRight size={17}/></a>
            <a className="text-action" href="#experiences"><span className="play-circle"><Play size={13} fill="currentColor"/></span> Discover visual learning</a>
          </div>
          <div className="hero-note"><span className="note-icon"><BookOpen size={16}/></span><span><strong>Built around Biology 9</strong><small>Punjab textbook • 2025–26 edition</small></span></div>
        </div>
        <div className="hero-art" aria-label="Interactive three-dimensional cell model">
          <ThreeCellScene />
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
          <div className="cell-glow"/>
          <div className="cell-shape"><div className="cell-membrane"/><div className="cell-core"><div className="core-dot"/></div><i className="organelle organelle-a"/><i className="organelle organelle-b"/><i className="organelle organelle-c"/><i className="organelle organelle-d"/><i className="organelle organelle-e"/></div>
          <div className="art-label label-top"><span className="label-pip"/> CELL STRUCTURE <small>Explore the building blocks of life</small></div>
          <div className="art-label label-bottom"><span className="label-pip"/> BIOLOGY / 09 <small>Curiosity starts here</small></div>
          <div className="floating-chip chip-one"><Dna size={17}/> <span>DNA</span></div>
          <div className="floating-chip chip-two"><Atom size={17}/> <span>ORGANELLES</span></div>
          <div className="art-index">01 <span> / 11</span></div>
        </div>
        <div className="hero-bottom"><span>01 — LEARN WITH CLARITY</span><span>SCIENCE, MADE VISIBLE <ArrowRight size={13}/></span></div>
      </section>

      <section className="trust-strip">
        <div><span className="strip-icon"><BookOpen size={17}/></span><span><strong>11 chapters</strong><small>Textbook-aligned learning</small></span></div>
        <div><span className="strip-icon"><Microscope size={17}/></span><span><strong>Visual exploration</strong><small>See how science works</small></span></div>
        <div><span className="strip-icon"><GraduationCap size={18}/></span><span><strong>Study at your pace</strong><small>Build understanding step by step</small></span></div>
        <div className="strip-note">CURIOUS MINDS<br/><b>GROW HERE.</b></div>
      </section>

      <section className="section chapters-section" id="chapters">
        <div className="section-heading">
          <div><div className="eyebrow">THE LEARNING LIBRARY <span className="eyebrow-line"/></div><h2>Explore the world<br/>of <em>biology.</em></h2></div>
          <p>Move through your Biology 9 syllabus one clear concept at a time. Every chapter is a new way to understand life.</p>
        </div>
        <div className="library-tools">
          <label className="search-box"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a chapter..." aria-label="Find a chapter"/></label>
          <div className="filter-wrap"><button className={"filter-button " + (activeFilter === "All chapters" ? "selected" : "")} onClick={() => setActiveFilter("All chapters")}>All chapters <span>11</span></button><button className={"filter-button " + (activeFilter === "Visual chapters" ? "selected" : "")} onClick={() => setActiveFilter("Visual chapters")}>Visual learning <Sparkles size={14}/></button></div>
        </div>
        <div className="chapter-grid">
          {filtered.map((chapter) => {
            const Icon = chapter.icon;
            return <article className="chapter-card" key={chapter.n}>
              <div className="card-top"><span className={"chapter-icon " + chapter.color}><Icon size={21}/></span><span className="chapter-number">CHAPTER {String(chapter.n).padStart(2,"0")}</span></div>
              <h3>{chapter.title}</h3><p>{chapter.desc}</p>
              <div className="card-bottom"><span>{chapter.topics} sections</span><a href={"/chapters/" + chapter.n} aria-label={"Explore " + chapter.title}>Explore <ArrowRight size={15}/></a></div>
            </article>;
          })}
          {filtered.length === 0 && <div className="empty-state">No matching chapters. Try another search.</div>}
        </div>
        <div className="chapter-footnote"><span className="tiny-check"><Check size={12}/></span> Chapter titles and section counts follow the uploaded Biology 9 contents page.</div>
      </section>

      <section className="experience-section" id="experiences">
        <div className="section-heading experience-heading">
          <div><div className="eyebrow">LEARNING BEYOND THE PAGE <span className="eyebrow-line"/></div><h2>See it. Explore it.<br/><em>Understand it.</em></h2></div>
          <p>Some ideas are easier to understand when you can see them in action. BIOVERSE is designed to make scientific processes visual.</p>
        </div>
        <div className="experience-grid">
          {experiences.map((item, i) => { const Icon = item.icon; return <article className={"experience-card " + item.tone} key={item.title}>
            <div className="experience-meta"><span>{item.tag}</span><span>0{i+1} / 03</span></div>
            <div className="experience-graphic"><div className="graphic-ring ring-a"/><div className="graphic-ring ring-b"/><div className="graphic-core"><Icon size={43} strokeWidth={1.25}/></div><span className="graphic-label">{item.label}</span></div>
            <h3>{item.title}</h3><p>{item.desc}</p><a className="coming-soon" href={i===0?"/lab/cell":i===1?"/lab/cell-cycle":"/practice"}>{i===0?"OPEN CELL EXPLORER":i===1?"OPEN MITOSIS LAB":"PRACTICE CONCEPTS"} <ArrowRight size={13}/></a>
          </article>; })}
        </div>
      </section>

      <section className="study-section" id="study">
        <div className="study-copy"><div className="eyebrow">A BETTER WAY TO REVISE <span className="eyebrow-line"/></div><h2>Build understanding.<br/><em>Keep it for exams.</em></h2><p>Clear explanations, helpful Urdu support, practice activities and revision tools will bring your learning together.</p><div className="study-actions"><a className="button button-light" href="#chapters">Browse the syllabus <ArrowRight size={16}/></a><a className="study-practice-link" href="/practice">Try a knowledge check <ArrowRight size={14}/></a></div></div>
        <div className="study-visual"><div className="study-sheet"><div className="sheet-top"><span>BIOVERSE / STUDY NOTES</span><span>09—BIO</span></div><div className="sheet-title">One concept<br/>at a time.</div><div className="sheet-line"/><div className="sheet-row"><span className="sheet-check"><Check size={12}/></span><span>Simple explanation</span><b>01</b></div><div className="sheet-row"><span className="sheet-check"><Check size={12}/></span><span>Visual understanding</span><b>02</b></div><div className="sheet-row"><span className="sheet-check"><Check size={12}/></span><span>Practice & revise</span><b>03</b></div><div className="sheet-footer">LEARN WITH CURIOSITY <Sparkles size={13}/></div></div><div className="study-stamp">UNDERSTAND<br/>THE WHY.</div></div>
      </section>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><Dna size={22}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></a><p>Biology, Beyond the Textbook.</p><span className="footer-copy">A learning project for Biology 9 · 2025–26</span></footer>
    </main>
  );
}