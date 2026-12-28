"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Languages, RotateCcw, Sparkles } from "lucide-react";
import type { Lesson } from "@/app/data/curriculum";

export default function LessonExperience({lesson}:{lesson:Lesson}) {
  const [showUrdu,setShowUrdu]=useState(false);
  const [done,setDone]=useState(false);
  const [showReflection,setShowReflection]=useState(false);
  useEffect(()=>{setDone(window.localStorage.getItem("bioverse-reviewed-"+lesson.id)==="true");},[lesson.id]);
  useEffect(()=>{window.localStorage.setItem("bioverse-reviewed-"+lesson.id,String(done));},[done,lesson.id]);
  return <div className="lesson-tools">
    <div className="lesson-tool-row"><button className={"tool-button "+(showUrdu?"tool-active":"")} onClick={()=>setShowUrdu(v=>!v)}><Languages size={15}/>{showUrdu?"Hide Urdu support":"Explain in Urdu"}</button><button className={"tool-button "+(showReflection?"tool-active":"")} onClick={()=>setShowReflection(v=>!v)}><Sparkles size={15}/>Quick check</button></div>
    {showUrdu&&<div className="urdu-panel"><span>URDU ASSISTANCE</span><p>{lesson.urdu}</p></div>}
    {showReflection&&<div className="reflection-panel"><strong>Think about it</strong><p>Can you explain this topic's key idea in your own words? Try giving one example from everyday life or another chapter.</p></div>}
    {lesson.id === "4-2" && <Link className="lab-link-button" href="/lab/cell-cycle">Open the interactive mitosis lab <span>→</span></Link>}
    <button className={"complete-button "+(done?"completed":"")} onClick={()=>setDone(v=>!v)}>{done?<><Check size={15}/> Marked as reviewed</>:<>Mark this topic as reviewed <Check size={15}/></>}</button>
    {done&&<p className="review-note"><Check size={13}/> Review state is saved in this browser. Account-based sync is planned for a later stage.</p>}
  </div>;
}
