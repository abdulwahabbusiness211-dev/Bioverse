"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Dna, Pause, Play, RotateCcw, Split, GitBranch } from "lucide-react";

type Stage = { name:string; phase:string; desc:string; detail:string; checkpoint:string };
const mitosis:Stage[] = [
 {name:"Interphase",phase:"PREPARATION",desc:"The cell grows, carries out normal functions and copies its DNA before division begins.",detail:"Interphase includes G1, S and G2. DNA replication takes place during the S phase, so each chromosome is copied.",checkpoint:"DNA is copied once before mitosis. The cell is preparing to divide."},
 {name:"Prophase",phase:"MITOSIS · 01",desc:"Chromatin condenses into visible chromosomes. The mitotic spindle forms and the nuclear envelope breaks down as mitosis progresses.",detail:"Each replicated chromosome has two sister chromatids joined at a centromere.",checkpoint:"Look for condensed, duplicated chromosomes and the developing spindle."},
 {name:"Metaphase",phase:"MITOSIS · 02",desc:"Chromosomes line up near the middle of the cell. Spindle fibres attach so sister chromatids can be separated accurately.",detail:"The metaphase arrangement helps each new nucleus receive an equivalent set of chromosomes.",checkpoint:"The chromosomes form a line across the cell's equator."},
 {name:"Anaphase",phase:"MITOSIS · 03",desc:"Sister chromatids separate and move toward opposite poles of the cell.",detail:"After separation, each chromatid is considered an individual chromosome.",checkpoint:"One copy of each chromosome moves toward each pole."},
 {name:"Telophase",phase:"MITOSIS · 04",desc:"Chromosomes reach opposite poles, begin to decondense and new nuclear envelopes form.",detail:"Two nuclei are forming within the same cell.",checkpoint:"Two new nuclei begin to appear."},
 {name:"Cytokinesis",phase:"CELL DIVISION",desc:"The cytoplasm divides, producing two daughter cells with the same chromosome number as the original cell.",detail:"Animal cells commonly form a cleavage furrow; plant cells form a cell plate.",checkpoint:"One parent cell has become two genetically very similar daughter cells."}
];
const meiosis:Stage[] = [
 {name:"Interphase",phase:"PREPARATION",desc:"The cell grows and replicates its DNA once before meiosis begins.",detail:"Each chromosome is duplicated into two sister chromatids. DNA is not replicated again between meiosis I and meiosis II.",checkpoint:"One DNA replication is followed by two successive divisions."},
 {name:"Prophase I",phase:"MEIOSIS I · 01",desc:"Homologous chromosomes pair up. In many organisms, non-sister chromatids exchange corresponding DNA segments during crossing over.",detail:"Pairing and crossing over create new combinations of genetic information.",checkpoint:"Homologous pairs form; crossing over can occur."},
 {name:"Metaphase I",phase:"MEIOSIS I · 02",desc:"Pairs of homologous chromosomes line up at the cell equator. Their orientation is random.",detail:"Independent assortment contributes to genetic variation in the resulting cells.",checkpoint:"Pairs line up together, rather than individual chromosomes lining up singly."},
 {name:"Anaphase I",phase:"MEIOSIS I · 03",desc:"Homologous chromosomes separate and move to opposite poles. Sister chromatids remain joined.",detail:"This is the reduction division: the chromosome sets are separated into two groups.",checkpoint:"Homologous chromosomes separate; sister chromatids stay together."},
 {name:"Telophase I",phase:"MEIOSIS I · 04",desc:"The first division ends and the cell divides into two haploid cells. Each chromosome still consists of two sister chromatids.",detail:"The cells have one chromosome from each homologous pair, but the chromosomes are still duplicated.",checkpoint:"Two haploid cells form. There is no second DNA replication."},
 {name:"Prophase II",phase:"MEIOSIS II · 01",desc:"A new spindle forms in each haploid cell. Chromosomes condense if they had relaxed, and the nuclear envelope breaks down where present.",detail:"Meiosis II begins in both cells. It resembles mitosis, but starts with haploid cells.",checkpoint:"Two cells enter a second division."},
 {name:"Metaphase II",phase:"MEIOSIS II · 02",desc:"Chromosomes line up individually at the equator of each cell.",detail:"Spindle fibres attach to sister chromatids from opposite poles.",checkpoint:"Individual chromosomes line up singly in both cells."},
 {name:"Anaphase II",phase:"MEIOSIS II · 03",desc:"Sister chromatids separate and move toward opposite poles in each cell.",detail:"Once separated, each chromatid is an individual chromosome.",checkpoint:"Sister chromatids finally separate in both cells."},
 {name:"Telophase II",phase:"MEIOSIS II · 04",desc:"Nuclei reform and cytokinesis completes the process, usually producing four haploid cells.",detail:"The resulting cells are genetically varied and contain half the chromosome number of the original diploid cell.",checkpoint:"Four haploid products are formed; chromosome number is reduced by half."}
];

function CellDiagram({mode,stage}:{mode:"mitosis"|"meiosis";stage:number}){
 if(mode==="mitosis") return <div className={"division-cell stage-"+stage} key={"mitosis-"+stage}>
  <div className="cell-wall"/><div className="nucleus nucleus-left"><div className="chromosome c1"/><div className="chromosome c2"/></div><div className="nucleus nucleus-right"><div className="chromosome c3"/><div className="chromosome c4"/></div><div className="spindle spindle-a"/><div className="spindle spindle-b"/><div className="spindle spindle-c"/><div className="cell-midline"/>
 </div>;
 return <div className={"meiosis-diagram meiosis-stage-"+stage} key={"meiosis-"+stage}>
  <div className="meiosis-parent"><span className="pole pole-left"/><span className="pole pole-right"/>
   <div className="homolog homolog-a"><i/><i/></div><div className="homolog homolog-b"><i/><i/></div>
   <div className="meiosis-equator"/>
  </div>
  <div className="meiosis-daughters"><div className="meiosis-child"><span className="child-pole"/><i className="chromosome-mark mark-a"/><i className="chromosome-mark mark-b"/></div><div className="meiosis-child"><span className="child-pole"/><i className="chromosome-mark mark-a"/><i className="chromosome-mark mark-b"/></div></div>
  <div className="meiosis-products"><div/><div/><div/><div/></div>
 </div>;
}

export default function CellCycleLab(){
 const [mode,setMode]=useState<"mitosis"|"meiosis">("mitosis");
 const [stage,setStage]=useState(0);
 const [playing,setPlaying]=useState(false);
 const stages=mode==="mitosis"?mitosis:meiosis;
 const current=stages[stage];
 const progress=useMemo(()=>((stage+1)/stages.length)*100,[stage,stages.length]);
 useEffect(()=>{
  if(!playing)return;
  const timer=window.setInterval(()=>setStage(value=>Math.min(stages.length-1,value+1)),2600);
  return()=>window.clearInterval(timer);
 },[playing,mode,stages.length]);
 useEffect(()=>{
  if(playing&&stage===stages.length-1)setPlaying(false);
 },[playing,stage,stages.length]);
 const changeMode=(next:"mitosis"|"meiosis")=>{setPlaying(false);setMode(next);setStage(0);};
 const move=(next:number)=>{setPlaying(false);setStage(Math.max(0,Math.min(stages.length-1,next)));};
 return <main className="lab-page">
  <header className="chapter-topbar"><Link href="/" className="brand"><span className="brand-mark"><Dna size={22}/></span><span>BIO<span>VERSE</span><small>VISUAL SCIENCE LAB</small></span></Link><Link href="/chapters/cell-cycle" className="back-library"><ArrowLeft size={15}/> Cell Cycle chapter</Link></header>
  <section className="lab-hero"><div className="eyebrow"><span className="eyebrow-dot"/> INTERACTIVE CELL DIVISION STUDIO</div><h1>Explore cell <em>division.</em></h1><p>Watch how cells divide, follow chromosome movement and compare the two processes that pass genetic information to new cells.</p>
   <div className="division-mode-switch" role="tablist" aria-label="Choose cell division process">
    <button role="tab" aria-selected={mode==="mitosis"} className={mode==="mitosis"?"active":""} onClick={()=>changeMode("mitosis")}><Split size={15}/> Mitosis <small>One division</small></button>
    <button role="tab" aria-selected={mode==="meiosis"} className={mode==="meiosis"?"active":""} onClick={()=>changeMode("meiosis")}><GitBranch size={15}/> Meiosis <small>Two divisions</small></button>
   </div>
  </section>
  <section className="mitosis-workspace">
   <div className="mitosis-visual">
    <div className="visual-top"><span>MODEL / {mode.toUpperCase()}</span><span>STAGE {String(stage+1).padStart(2,"0")} OF {String(stages.length).padStart(2,"0")}</span></div>
    <div className="division-progress"><i style={{width:progress+"%"}}/></div>
    <CellDiagram mode={mode} stage={stage}/>
    <div className="visual-caption">CONCEPTUAL CHROMOSOME MODEL · NOT TO SCALE</div>
    <div className="diagram-key"><span><i className="key-maternal"/> Homolog A</span><span><i className="key-paternal"/> Homolog B</span><span><i className="key-spindle"/> Spindle / movement</span></div>
   </div>
   <div className="stage-panel"><span className="stage-phase">{current.phase}</span><h2>{current.name}</h2><p>{current.desc}</p>
    <div className="detail-box"><strong>What is happening?</strong><p>{current.detail}</p></div>
    <div className="checkpoint-box"><span>LEARNING CHECKPOINT</span><p>{current.checkpoint}</p></div>
    <div className="stage-controls"><button className="round-control" onClick={()=>move(stage-1)} disabled={stage===0} aria-label="Previous stage"><ArrowLeft size={17}/></button><button className="play-control" onClick={()=>setPlaying(v=>!v)}>{playing?<Pause size={16}/>:<Play size={16}/>} {playing?"Pause guide":"Play guide"}</button><button className="round-control" onClick={()=>move(stage+1)} disabled={stage===stages.length-1} aria-label="Next stage"><ArrowRight size={17}/></button></div>
    <button className="reset-control" onClick={()=>{setStage(0);setPlaying(false)}}><RotateCcw size={13}/> Restart this process</button>
   </div>
  </section>
  <section className="stage-timeline"><div className="timeline-heading"><span>{mode.toUpperCase()} TIMELINE</span><span>SELECT ANY STAGE TO INSPECT</span></div><div className={"timeline-items "+(mode==="meiosis"?"meiosis-timeline":"")}>{stages.map((s,i)=><button key={s.name} className={"timeline-stage "+(i===stage?"current":"")+(i<stage?" passed":"")} onClick={()=>move(i)}><span className="timeline-dot">{i<stage?"✓":String(i+1).padStart(2,"0")}</span><strong>{s.name}</strong><small>{s.phase}</small></button>)}</div></section>
  <section className="division-comparison"><div className="comparison-heading"><div className="eyebrow">THE BIG PICTURE <span className="eyebrow-line"/></div><h2>Two processes.<br/><em>Different outcomes.</em></h2><p>Both begin after DNA replication, but their number of divisions and final products are different.</p></div>
   <div className="comparison-table"><div className="comparison-row comparison-head"><span>FEATURE</span><strong>MITOSIS</strong><strong>MEIOSIS</strong></div>
    <div className="comparison-row"><span>Number of divisions</span><b>One</b><b>Two</b></div>
    <div className="comparison-row"><span>Cells produced</span><b>Usually two</b><b>Usually four</b></div>
    <div className="comparison-row"><span>Chromosome number</span><b>Maintained</b><b>Halved</b></div>
    <div className="comparison-row"><span>Genetic result</span><b>Usually very similar</b><b>Genetically varied</b></div>
    <div className="comparison-row"><span>Main role</span><b>Growth and repair</b><b>Formation of gametes in animals</b></div>
   </div>
  </section>
  <section className="lab-note"><strong>Scientific note</strong><p>These are simplified educational models. The chromosome shapes and counts are illustrative, not a literal count for humans or another named organism. In meiosis, homologous chromosomes separate in meiosis I; sister chromatids separate in meiosis II.</p></section>
  <footer className="footer"><Link className="brand footer-brand" href="/"><span className="brand-mark"><Dna size={21}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></Link><span className="footer-copy">Visual Science Lab · Cell Cycle</span></footer>
 </main>;
}
