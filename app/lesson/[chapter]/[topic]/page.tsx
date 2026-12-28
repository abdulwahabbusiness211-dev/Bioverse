"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Languages, Lightbulb, ListChecks, RotateCcw } from "lucide-react";
import { getChapter, getTopic } from "@/lib/curriculum";

export default function LessonPage() {
  const params = useParams<{chapter:string;topic:string}>();
  const chapterId = Number(params.chapter);
  const chapter = useMemo(()=>getChapter(chapterId),[chapterId]);
  const topic = useMemo(()=>chapter ? getTopic(chapter.id,params.topic) : undefined,[chapter,params.topic]);
  const [showUrdu,setShowUrdu] = useState(false);
  const [done,setDone] = useState(false);
  useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("bioverse-completed-lessons")||"[]");setDone(saved.some((item:{chapter:number;topic:string})=>item.chapter===chapterId&&item.topic===params.topic));}catch{}},[chapterId,params.topic]);
  const [checked,setChecked] = useState<number[]>([]);
  if(!chapter || !topic) return <main className="learning-shell"><Link href="/">Return to BIOVERSE</Link></main>;
  const index=chapter.topics.findIndex(t=>t.slug===topic.slug);
  const previous=chapter.topics[index-1];
  const next=chapter.topics[index+1];
  const question=topic.outcomes[0];
  return <main className="learning-shell">
    <header className="learning-top"><Link href="/" className="learning-brand">BIO<span>VERSE</span></Link><Link href={`/chapters/${chapter.id}`} className="back-link"><ArrowLeft size={15}/> Chapter {chapter.id}</Link></header>
    <div className="lesson-layout">
      <aside className="lesson-sidebar"><span className="eyebrow">CHAPTER {String(chapter.id).padStart(2,"0")}</span><h3>{chapter.title}</h3>{chapter.topics.map((t,i)=><Link key={t.slug} className={t.slug===topic.slug?"side-topic active":"side-topic"} href={`/lesson/${chapter.id}/${t.slug}`}><span>{String(i+1).padStart(2,"0")}</span>{t.title}</Link>)}</aside>
      <article className="lesson-content">
        <div className="lesson-breadcrumb">BIOVERSE <span>/</span> CHAPTER {chapter.id} <span>/</span> LESSON {index+1}</div>
        <span className="eyebrow">LESSON {String(index+1).padStart(2,"0")} · BIOLOGY 9</span>
        <h1>{topic.title}</h1>
        <p className="lesson-lead">{topic.overview}</p>
        <div className="lesson-toolbar"><button className="language-toggle" onClick={()=>setShowUrdu(!showUrdu)}><Languages size={16}/>{showUrdu?"Hide Urdu help":"Urdu assistance"}<ChevronDown size={14}/></button><span>ORIGINAL LEARNING NOTES</span></div>
        {showUrdu&&<div className="urdu-panel"><strong>آسان اردو میں</strong><p>{topic.urdu}</p></div>}
        <section className="lesson-card"><div className="lesson-card-icon"><Lightbulb size={19}/></div><div><span className="eyebrow">THE CORE IDEA</span><h2>Understand the concept</h2><p>{topic.overview}</p><p>This lesson introduces the central idea. Work through the learning goals below, then explain the concept in your own words and connect it to the examples in your textbook.</p></div></section>
        <section className="learning-goals"><div className="lesson-section-title"><ListChecks size={19}/><h2>By the end, you should be able to</h2></div>{topic.outcomes.map((outcome,i)=><label className="goal-row" key={outcome}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(old=>e.target.checked?[...old,i]:old.filter(n=>n!==i))}/><span>{outcome}</span></label>)}</section>
        <section className="quick-check"><span className="eyebrow">CHECK YOUR UNDERSTANDING</span><h2>Quick reflection</h2><p>{question}</p><p className="reflection-hint">Try answering aloud or write a two-sentence explanation in your notebook. This is a self-check prompt, not a graded test.</p></section>
        <button className={done?"complete-button completed":"complete-button"} onClick={()=>{const nextDone=!done;setDone(nextDone);try{const key="bioverse-completed-lessons";const saved=JSON.parse(localStorage.getItem(key)||"[]");const filtered=saved.filter((item:{chapter:number;topic:string})=>!(item.chapter===chapter.id&&item.topic===topic.slug));if(nextDone)filtered.push({chapter:chapter.id,topic:topic.slug,title:topic.title});localStorage.setItem(key,JSON.stringify(filtered));}catch{}}}>{done?<><Check size={17}/> Lesson marked complete</>:<>Mark lesson complete <Check size={17}/></>}</button>
        <div className="lesson-pagination">{previous?<Link href={`/lesson/${chapter.id}/${previous.slug}`}><span>PREVIOUS LESSON</span><strong>← {previous.title}</strong></Link>:<Link href={`/chapters/${chapter.id}`}><span>BACK TO CHAPTER</span><strong>← Chapter overview</strong></Link>}{next?<Link href={`/lesson/${chapter.id}/${next.slug}`} className="next-lesson"><span>NEXT LESSON</span><strong>{next.title} →</strong></Link>:<Link href="/#chapters" className="next-lesson"><span>CHAPTER COMPLETE</span><strong>Explore chapters →</strong></Link>}</div>
      </article>
    </div>
    <footer className="learning-footer"><span>BIOVERSE · LEARN WITH CLARITY</span><span>{chapter.title}</span></footer>
  </main>;
}