"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookCheck, Check, Dna, RotateCcw, Trophy } from "lucide-react";
import { curriculum } from "@/app/data/curriculum";

const questions=[
{chapter:1,q:"Which statement best describes biology?",options:["Study of rocks","Scientific study of life","Study of stars","Study of weather"],answer:1,why:"Biology is the scientific study of living organisms and life processes."},
{chapter:1,q:"What makes a scientific hypothesis useful?",options:["It cannot be tested","It is always correct","It can be tested with evidence","It is based only on opinion"],answer:2,why:"A hypothesis should be testable so evidence can support or challenge it."},
{chapter:2,q:"Which is the broadest group in the three-domain system?",options:["Species","Genus","Domain","Family"],answer:2,why:"Domain is the broadest of these taxonomic ranks."},
{chapter:2,q:"Binomial nomenclature gives a species a name made of:",options:["One word","Two parts","Three numbers","A local nickname"],answer:1,why:"The scientific name has a genus name and a specific epithet."},
{chapter:3,q:"What is the basic structural and functional unit of life?",options:["Organ","Tissue","Cell","Organ system"],answer:2,why:"The cell is the basic structural and functional unit of living organisms."},
{chapter:3,q:"Which structure is characteristic of plant cells but not typical animal cells?",options:["Cell membrane","Cytoplasm","Cell wall","Ribosome"],answer:2,why:"Plant cells have a cellulose cell wall; animal cells do not."},
{chapter:4,q:"During which phase of interphase is DNA replicated?",options:["G1","S","G2","Cytokinesis"],answer:1,why:"DNA synthesis occurs during the S phase."},
{chapter:4,q:"What is the usual outcome of mitosis in a typical body cell?",options:["Four haploid cells","Two genetically similar daughter nuclei","One cell with no DNA","Four different organisms"],answer:1,why:"Mitosis usually produces two daughter nuclei with the same chromosome number as the parent nucleus."},
{chapter:5,q:"Which sequence shows increasing levels of organization?",options:["Organ → cell → tissue","Cell → tissue → organ","Tissue → cell → organ","Organ system → cell → tissue"],answer:1,why:"Cells form tissues, tissues form organs, and organs work together in organ systems."},
{chapter:5,q:"Homeostasis helps an organism to:",options:["Stop all reactions","Keep internal conditions within suitable limits","Avoid using energy","Become unicellular"],answer:1,why:"Homeostasis regulates internal conditions despite changing surroundings."},
{chapter:6,q:"Proteins are made from smaller units called:",options:["Nucleotides","Fatty acids","Amino acids","Monosaccharides"],answer:2,why:"Amino acids are the building blocks of proteins."},
{chapter:6,q:"Which molecule stores hereditary information in most organisms?",options:["ATP","DNA","Starch","Water"],answer:1,why:"DNA stores hereditary information in most organisms."},
{chapter:7,q:"Enzymes are biological:",options:["Catalysts","Fuel cells","Minerals","Waste products"],answer:0,why:"Enzymes speed up biochemical reactions without being consumed overall."},
{chapter:7,q:"The region where a substrate binds to an enzyme is the:",options:["Cell wall","Active site","Nucleus","Phospholipid tail"],answer:1,why:"The active site interacts with the substrate."},
{chapter:8,q:"ATP is often described as the cell's:",options:["Genetic code","Energy currency","Outer membrane","Waste store"],answer:1,why:"ATP transfers usable energy to many cellular processes."},
{chapter:8,q:"Photosynthesis converts light energy into:",options:["Sound energy","Chemical energy","Nuclear energy","No energy"],answer:1,why:"Light energy is stored as chemical energy in organic molecules."},
{chapter:9,q:"Which plant tissue mainly transports water and mineral ions?",options:["Phloem","Xylem","Epidermis","Cortex only"],answer:1,why:"Xylem conducts water and dissolved mineral ions through the plant."},
{chapter:9,q:"Transpiration is mainly the loss of:",options:["Oxygen from roots","Water vapour from aerial parts","Sugar from seeds","Minerals from flowers"],answer:1,why:"Transpiration is water-vapour loss, mainly through stomata."},
{chapter:10,q:"Which process is a form of artificial vegetative propagation?",options:["Grafting","Pollination","Seed dispersal","Fertilization"],answer:0,why:"Grafting joins plant parts to grow a new plant with selected characteristics."},
{chapter:10,q:"Sexual reproduction involves:",options:["No gametes","Fusion of gametes","Only one cell division","No genetic information"],answer:1,why:"Sexual reproduction involves the fusion of gametes during fertilization."},
{chapter:11,q:"What is the mean of 2, 4 and 6?",options:["2","3","4","6"],answer:2,why:"Mean = (2 + 4 + 6) ÷ 3 = 4."},
{chapter:11,q:"Which chart is commonly used to compare values across categories?",options:["Bar chart","Cell diagram","Food web","Timeline"],answer:0,why:"A bar chart compares quantities across distinct categories."}
];

export default function PracticePage(){
const [chapter,setChapter]=useState("all");const [answers,setAnswers]=useState<Record<number,number>>({});const [submitted,setSubmitted]=useState(false);
const filtered=useMemo(()=>questions.map((q,i)=>({...q,index:i})).filter(q=>chapter==="all"||q.chapter===Number(chapter)),[chapter]);
const score=filtered.filter(q=>answers[q.index]===q.answer).length;
function reset(){setAnswers({});setSubmitted(false)}
return <main className="practice-page"><header className="chapter-topbar"><Link className="brand" href="/"><span className="brand-mark"><Dna size={22}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></Link><Link href="/" className="back-library"><ArrowLeft size={15}/> Home</Link></header>
<section className="practice-hero"><div className="eyebrow"><span className="eyebrow-dot"/> CHECK YOUR UNDERSTANDING</div><h1>Practice makes <em>progress.</em></h1><p>Test your Biology 9 knowledge with original practice questions and instant explanations.</p><div className="practice-filter"><label htmlFor="chapter-filter">PRACTICE BY CHAPTER</label><select id="chapter-filter" value={chapter} onChange={e=>{setChapter(e.target.value);reset()}}><option value="all">All chapters · 22 questions</option>{curriculum.map(c=><option key={c.number} value={String(c.number)}>Chapter {c.number} · {c.title}</option>)}</select></div></section>
<section className="quiz-area"><div className="quiz-heading"><span><BookCheck size={17}/> KNOWLEDGE CHECK</span><span>{filtered.length} QUESTIONS</span></div>
{filtered.map((q,i)=><article className="question-card" key={q.index}><div className="question-meta"><span>QUESTION {String(i+1).padStart(2,"0")}</span><span>CHAPTER {String(q.chapter).padStart(2,"0")}</span></div><h2>{q.q}</h2><div className="answer-options">{q.options.map((option,j)=><button key={option} disabled={submitted} className={"answer-option "+(answers[q.index]===j?"chosen":"")+(submitted&&j===q.answer?" correct":"")+(submitted&&answers[q.index]===j&&j!==q.answer?" incorrect":"")} onClick={()=>setAnswers(a=>({...a,[q.index]:j}))}><span>{String.fromCharCode(65+j)}</span>{option}{submitted&&j===q.answer&&<Check size={16}/>}</button>)}</div>{submitted&&<div className="answer-explanation"><strong>{answers[q.index]===q.answer?"Correct!":"Review this idea"}</strong><p>{q.why}</p></div>}</article>)}
{!submitted?<button className="button button-green quiz-submit" onClick={()=>setSubmitted(true)} disabled={Object.keys(answers).length!==filtered.length}>Check my answers <ArrowRight size={16}/></button>:<div className="quiz-result"><div className="result-icon"><Trophy size={24}/></div><div><span>YOUR RESULT</span><h2>{score} / {filtered.length}</h2><p>{score===filtered.length?"Excellent work. Every answer is correct.":score>=filtered.length/2?"Good effort. Review the explanations and try again.":"Keep learning. Revisit the chapter lessons and give it another try."}</p></div><button className="button button-dark" onClick={reset}><RotateCcw size={15}/> Try again</button></div>}
<p className="quiz-footnote">Practice questions are original learning checks, not official board exam questions.</p></section><footer className="footer"><Link className="brand footer-brand" href="/"><span className="brand-mark"><Dna size={21}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></Link><span className="footer-copy">Practice · Biology 9</span></footer></main>
}
