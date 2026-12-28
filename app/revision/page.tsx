"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, BookOpen, Dna, Search, Sparkles } from "lucide-react";
import { curriculum } from "@/app/data/curriculum";
const terms=[
["Active site","The region of an enzyme where a substrate binds and a reaction is facilitated.","7"],
["ATP","A molecule that transfers usable energy for many cellular processes.","8"],
["Biodiversity","The variety of life at genetic, species and ecosystem levels.","2"],
["Binomial nomenclature","A two-part scientific naming system for species.","2"],
["Cell","The basic structural and functional unit of living organisms.","3"],
["Cell cycle","The sequence of growth, DNA replication and division in a cell.","4"],
["Chloroplast","A plant-cell organelle where photosynthesis takes place.","3, 8"],
["Chromosome","A DNA-containing structure that carries genetic information.","4"],
["Cytoplasm","The material inside the cell membrane where many reactions occur.","3"],
["Differentiation","The process through which a cell becomes specialized.","3"],
["Enzyme","A biological catalyst that speeds up a reaction.","7"],
["Eukaryote","An organism whose cells contain a membrane-bound nucleus.","2"],
["Homeostasis","Regulation of internal conditions within suitable limits.","5"],
["Hypothesis","A proposed explanation that can be tested by investigation.","1"],
["Meiosis","A type of cell division that reduces chromosome number.","4"],
["Metabolism","The sum of chemical reactions in an organism.","7"],
["Mitosis","Nuclear division that usually produces two similar daughter nuclei.","4"],
["Nucleotide","A building block of nucleic acids such as DNA and RNA.","6"],
["Osmosis","Net movement of water across a selectively permeable membrane.","9"],
["Photosynthesis","The process that converts light energy into chemical energy in organic molecules.","8"],
["Phloem","Plant vascular tissue that transports organic substances.","9"],
["Species","A basic taxonomic rank used to identify a kind of organism.","2"],
["Stem cell","A cell that can self-renew and can develop into specialized cell types.","3"],
["Translocation","Movement of organic substances through phloem in plants.","9"],
["Transpiration","Loss of water vapour from aerial parts of a plant.","9"],
["Xylem","Plant vascular tissue that transports water and mineral ions.","9"]
];
export default function RevisionPage(){
const [query,setQuery]=useState("");const [chapter,setChapter]=useState("all");const [flipped,setFlipped]=useState<string|null>(null);
const filtered=useMemo(()=>terms.filter(([term,desc,ch])=>(term+" "+desc).toLowerCase().includes(query.toLowerCase())&&(chapter==="all"||ch.split(", ").includes(chapter))),[query,chapter]);
return <main className="revision-page"><header className="chapter-topbar"><Link className="brand" href="/"><span className="brand-mark"><Dna size={22}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></Link><Link href="/" className="back-library"><ArrowLeft size={15}/> Home</Link></header>
<section className="revision-hero"><div className="eyebrow"><span className="eyebrow-dot"/> QUICK RECALL & REVISION</div><h1>Make knowledge <em>stick.</em></h1><p>Search important Biology 9 terms, refresh key ideas and jump back into the chapter when you need a deeper explanation.</p><div className="revision-stats"><span><BookOpen size={15}/> {terms.length} key terms</span><span><Sparkles size={15}/> 11 chapters</span></div></section>
<section className="revision-content"><div className="revision-toolbar"><label className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a term or definition..." aria-label="Search revision terms"/></label><select value={chapter} onChange={e=>setChapter(e.target.value)}><option value="all">All chapters</option>{curriculum.map(c=><option key={c.number} value={String(c.number)}>Chapter {c.number}</option>)}</select></div><div className="glossary-grid">{filtered.map(([term,desc,ch])=><article className={"glossary-card flashcard "+(flipped===term?"is-flipped":"")} key={term}><div className="flashcard-inner"><div className="flashcard-face flashcard-front"><div className="glossary-meta"><span>KEY TERM</span><span>CHAPTER {ch}</span></div><h2>{term}</h2><p>Tap to reveal the definition.</p><button type="button" className="flashcard-flip" onClick={()=>setFlipped(flipped===term?null:term)}>Reveal definition <Sparkles size={14}/></button></div><div className="flashcard-face flashcard-back"><div className="glossary-meta"><span>DEFINITION</span><span>CHAPTER {ch}</span></div><p className="flashcard-definition">{desc}</p><button type="button" className="flashcard-flip" onClick={()=>setFlipped(flipped===term?null:term)}>Flip back <ArrowLeft size={14}/></button></div></div></article>)}</div>{filtered.length===0&&<div className="empty-state">No matching terms. Try a different search.</div>}<p className="revision-note">These are original, concise revision definitions. Use the chapter lessons for fuller explanations and examples.</p></section>
<footer className="footer"><Link className="brand footer-brand" href="/"><span className="brand-mark"><Dna size={21}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></Link><span className="footer-copy">Revision Center · Biology 9</span></footer></main>
}
