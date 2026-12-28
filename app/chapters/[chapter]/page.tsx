import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3 } from "lucide-react";
import { getChapter, curriculum } from "@/lib/curriculum";

export function generateStaticParams() { return curriculum.map((chapter) => ({ chapter: String(chapter.id) })); }

export default async function ChapterPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: raw } = await params;
  const id = Number(raw);
  const chapter = Number.isInteger(id) ? getChapter(id) : undefined;
  if (!chapter) notFound();
  return <main className="learning-shell">
    <header className="learning-top"><Link href="/" className="learning-brand">BIO<span>VERSE</span></Link><Link href="/#chapters" className="back-link"><ArrowLeft size={15}/> All chapters</Link></header>
    <section className="chapter-hero">
      <div className="eyebrow">BIOLOGY 9 / CHAPTER {String(chapter.id).padStart(2,"0")}</div>
      <h1>{chapter.title}</h1><p>{chapter.description}</p>
      <div className="chapter-stats"><span><BookOpen size={15}/>{chapter.topics.length} textbook sections</span><span><Clock3 size={15}/>Self-paced learning</span></div>
    </section>
    <section className="topic-list-section"><div className="topic-section-heading"><div><span className="eyebrow">CHAPTER CONTENTS</span><h2>Learn this chapter</h2></div><span className="topic-count">{chapter.topics.length} TOPICS</span></div>
      <div className="topic-list">{chapter.topics.map((item,index)=><Link href={`/lesson/${chapter.id}/${item.slug}`} className="topic-row" key={item.slug}>
        <span className="topic-index">{String(index+1).padStart(2,"0")}</span><span className="topic-copy"><strong>{item.title}</strong><small>{item.overview}</small></span><span className="topic-open"><ArrowRight size={18}/></span>
      </Link>)}</div>
    </section>
    <footer className="learning-footer"><span>LEARN • EXPLORE • DISCOVER</span><span>Punjab Biology 9 · 2025–26</span></footer>
  </main>;
}