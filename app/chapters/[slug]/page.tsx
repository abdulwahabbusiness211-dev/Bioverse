import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronRight, Dna, GraduationCap, Languages, Sparkles } from "lucide-react";
import { curriculum, getChapter } from "@/app/data/curriculum";
import LessonExperience from "@/app/components/LessonExperience";

export function generateStaticParams() { return curriculum.map((chapter) => ({ slug: chapter.slug })); }

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();
  const index = curriculum.findIndex((item) => item.slug === slug);
  const previous = curriculum[index - 1];
  const next = curriculum[index + 1];
  return <main className="chapter-page">
    <header className="chapter-topbar">
      <Link className="brand" href="/"><span className="brand-mark"><Dna size={22}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></Link>
      <Link href="/" className="back-library"><ArrowLeft size={15}/> All chapters</Link>
    </header>
    <section className="chapter-hero">
      <div className="chapter-hero-inner">
        <div className="eyebrow"><span className="eyebrow-dot"/> BIOLOGY 9 / CHAPTER {String(chapter.number).padStart(2,"0")}</div>
        <h1>{chapter.title}<span>.</span></h1>
        <p>{chapter.intro}</p>
        <div className="chapter-meta"><span><BookOpen size={15}/>{chapter.lessons.length} learning sections</span><span><Languages size={15}/>English + Urdu support</span><span><GraduationCap size={16}/>Study at your pace</span></div>
      </div>
      <div className="chapter-orbit"><div className="chapter-orbit-inner"><Dna size={76} strokeWidth={1}/></div><span>CHAPTER {String(chapter.number).padStart(2,"0")}</span></div>
    </section>
    <section className="lesson-layout">
      <aside className="lesson-sidebar"><div className="sidebar-kicker">IN THIS CHAPTER</div><div className="sidebar-title">Learning path</div>{chapter.lessons.map((lesson,i)=><a key={lesson.id} href={"#"+lesson.id} className="sidebar-link"><span>{String(i+1).padStart(2,"0")}</span>{lesson.title}<ChevronRight size={14}/></a>)}<div className="sidebar-note"><Sparkles size={16}/><p>Take your time. Understanding one idea well is better than rushing through many.</p></div></aside>
      <div className="lesson-content"><div className="content-kicker">YOUR CHAPTER GUIDE <span>{String(chapter.number).padStart(2,"0")} / 11</span></div><h2>Start with the <em>big picture.</em></h2><p className="content-intro">Choose a topic below to learn its central idea, review key terminology and check your understanding.</p>
        {chapter.lessons.map((lesson,i)=><article className="lesson-card" id={lesson.id} key={lesson.id}><div className="lesson-card-head"><span className="lesson-index">LESSON {String(i+1).padStart(2,"0")}</span><span className="lesson-id">{lesson.id}</span></div><h3>{lesson.title}</h3><p>{lesson.summary}</p><div className="key-idea"><span>KEY IDEA</span><strong>{lesson.keyIdea}</strong></div><LessonExperience lesson={lesson}/></article>)}
        <div className="chapter-navigation">{previous ? <Link href={"/chapters/"+previous.slug}><span><ArrowLeft size={15}/> PREVIOUS CHAPTER</span><strong>{previous.title}</strong></Link>:<span/>}{next ? <Link href={"/chapters/"+next.slug}><span>NEXT CHAPTER <ArrowRight size={15}/></span><strong>{next.title}</strong></Link>:<Link href="/">Back to BIOVERSE home <ArrowRight size={15}/></Link>}</div>
      </div>
    </section>
    <footer className="footer"><Link className="brand footer-brand" href="/"><span className="brand-mark"><Dna size={21}/></span><span>BIO<span>VERSE</span><small>LEARN • EXPLORE • DISCOVER</small></span></Link><span className="footer-copy">Biology, Beyond the Textbook.</span></footer>
  </main>;
}
