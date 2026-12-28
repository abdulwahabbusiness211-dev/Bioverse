import Link from "next/link";
import { ArrowLeft, Dna } from "lucide-react";
export default function NotFound(){return <main className="not-found"><Dna size={44}/><span>404 / NOT FOUND</span><h1>This chapter isn't here.</h1><p>Let's return to the Biology 9 learning library.</p><Link href="/"><ArrowLeft size={15}/> Back to BIOVERSE</Link></main>}
