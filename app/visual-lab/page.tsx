"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Atom, Dna, Pause, Play, RotateCcw } from "lucide-react";

const parts=[
{name:"Nucleus",desc:"The nucleus contains most of the cell's genetic material and helps coordinate cell activities.",role:"Control and genetic information"},
{name:"Mitochondrion",desc:"Mitochondria are involved in cellular respiration and ATP production.",role:"Energy conversion"},
{name:"Cell membrane",desc:"The cell membrane forms a boundary and regulates movement of substances into and out of the cell.",role:"Selective boundary"},
{name:"Cytoplasm",desc:"The cytoplasm is the material inside the cell membrane where many cell activities take place.",role:"Site of many reactions"},
{name:"Chloroplast",desc:"In plant cells, chloroplasts contain chlorophyll and are the site of photosynthesis.",role:"Photosynthesis in plant cells"}
];
const stages=[
{name:"Interphase",desc:"The cell grows, carries out its usual functions and prepares for division."},
{name:"Prophase",desc:"Chromosomes become more visible and the structures involved in division begin to organize."},
{name:"Metaphase",desc:"Chromosomes line up around the middle of the cell."},
{name:"Anaphase",desc:"Sister chromatids separate and move towards opposite sides."},
{name:"Telophase",desc:"New nuclei form around the separated chromosome sets."},
{name:"Cytokinesis",desc:"The cytoplasm divides, producing two daughter cells."}
];
export default function VisualLab(){
 const [part,setPart]=useState(0);const [stage,setStage]=useState(0);const [playing,setPlaying]=useState(false);
 return <main className="learning-shell"><header className="learning-top"><Link href="/" className="learning-brand">BIO<span>VERSE</span></Link><Link href="/" className="back-link"><ArrowLeft size={15}/> Home</Link></header>
 <section className="lab-header"><span className="eyebrow">BIOVERSE / INTERACTIVE VISUAL LAB</span><h1>Explore biology<br/><em>visually.</em></h1><p>Select cell structures, inspect their functions and step through the stages of mitosis.</p></section>
 <section className="lab-grid">
 <article className="lab-panel"><div className="lab-panel-top"><span className="eyebrow">01 / CELL EXPLORER</span><span className="lab-live">INTERACTIVE MODEL</span></div>
 <div className="cell-stage"><div className="cell-model"><button className="cell-part nucleus" onClick={()=>setPart(0)} aria-label="Explore nucleus"/><button className="cell-part mito" onClick={()=>setPart(1)} aria-label="Explore mitochondrion"/><button className="cell-part membrane" onClick={()=>setPart(2)} aria-label="Explore cell membrane"/><button className="cell-part cyto" onClick={()=>setPart(3)} aria-label="Explore cytoplasm"/><button className="cell-part chloro" onClick={()=>setPart(4)} aria-label="Explore chloroplast"/><span className="cell-model-caption">SELECT A STRUCTURE</span></div></div>
 <div className="part-selector">{parts.map((p,i)=><button key={p.name} className={part===i?"part-chip active":"part-chip"} onClick={()=>setPart(i)}>{p.name}</button>)}</div>
 <div className="part-info"><span className="eyebrow">CELL STRUCTURE / {String(part+1).padStart(2,"0")}</span><h2>{parts[part].name}</h2><p>{parts[part].desc}</p><small>{parts[part].role}</small></div><p className="lab-disclaimer">Simplified conceptual illustration, not a scale-accurate cell reconstruction.</p></article>
 <article className="lab-panel mitosis-panel"><div className="lab-panel-top"><span className="eyebrow">02 / MITOSIS JOURNEY</span><span className="lab-live">STAGE EXPLORER</span></div>
 <div className="mitosis-visual"><div className={"mitosis-cell stage-"+stage}><div className="mitosis-chromosomes"><i/><i/><i/><i/></div><div className="mitosis-spindle"/></div><span className="mitosis-stage-label">{stages[stage].name.toUpperCase()}</span></div>
 <div className="stage-dots">{stages.map((s,i)=><button key={s.name} className={stage===i?"stage-dot active":"stage-dot"} onClick={()=>{setStage(i);setPlaying(false)}} aria-label={s.name}/>)}</div>
 <div className="part-info"><span className="eyebrow">STAGE {String(stage+1).padStart(2,"0")} / 06</span><h2>{stages[stage].name}</h2><p>{stages[stage].desc}</p></div>
 <div className="mitosis-controls"><button onClick={()=>{setStage(0);setPlaying(false)}}><RotateCcw size={15}/> Reset</button><button onClick={()=>setPlaying(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?"Pause":"Play concept"}</button><button onClick={()=>setStage((stage+1)%stages.length)}>Next <ArrowRight size={15}/></button></div>
 <p className="lab-disclaimer">Stage controls let you study the sequence. Playback is a guided concept control, not a timed biological simulation.</p></article>
 </section><footer className="learning-footer"><span>BIOVERSE · VISUALIZE TO UNDERSTAND</span><Link href="/practice">Try practice questions <ArrowRight size={14}/></Link></footer></main>;
}