"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Code2, Download, GraduationCap, Smartphone, Terminal, X } from "lucide-react";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

export default function Home() {
  const [installEvent,setInstallEvent]=useState<InstallEvent|null>(null);
  const [notice,setNotice]=useState("");
  useEffect(()=>{
    const handler=(event:Event)=>{event.preventDefault();setInstallEvent(event as InstallEvent);};
    window.addEventListener("beforeinstallprompt",handler);
    return ()=>window.removeEventListener("beforeinstallprompt",handler);
  },[]);
  async function install(){
    if(!installEvent){setNotice("To install on Android, open your browser menu and choose Install app or Add to Home screen.");return;}
    await installEvent.prompt();
    const choice=await installEvent.userChoice;
    setNotice(choice.outcome==="accepted"?"Installation accepted. Look for Syntax Studio on your home screen.":"You can install it later from your browser menu.");
    setInstallEvent(null);
  }
  return <main className="personal-home">
    <header className="personal-header">
      <Link href="/" className="personal-brand"><span className="personal-brand-mark">{"</>"}</span><span>Syntax Studio</span></Link>
      <button className="personal-install" onClick={install}><Download size={16}/>{installEvent?"Install app":"Install"}</button>
    </header>
    <section className="personal-hero">
      <div className="personal-eyebrow"><span/> YOUR PERSONAL CODING SPACE</div>
      <h1>Learn to code.<br/><em>Build anything.</em></h1>
      <p>Start from zero, understand each idea in simple language, practise with real code and build your skills one step at a time.</p>
      <div className="personal-actions"><Link href="/languages" className="personal-primary">Choose a language <ArrowRight size={17}/></Link><Link href="/studio" className="personal-secondary"><Terminal size={16}/> Open code editor</Link></div>
      <div className="personal-hero-art" aria-hidden="true"><div className="personal-code-window"><div><i/><i/><i/><span>your_next_idea.py</span></div><pre><b>learn</b>(<em>something_new</em>){ "\n"}<b>build</b>(<em>something_real</em>){ "\n"}<strong>keep_going()</strong></pre><small>ONE STEP AT A TIME</small></div><div className="personal-orbit orbit-a"/><div className="personal-orbit orbit-b"/></div>
    </section>
    <section className="personal-start">
      <div className="personal-section-heading"><div><span>START HERE</span><h2>What would you like to do?</h2></div><Link href="/languages">All languages <ArrowRight size={15}/></Link></div>
      <div className="personal-choice-grid">
        <Link href="/languages" className="personal-choice"><div className="personal-choice-icon purple"><Code2/></div><div><h3>Learn a language</h3><p>Choose Python, JavaScript, web development and more.</p></div><ArrowRight className="choice-arrow"/></Link>
        <Link href="/studio" className="personal-choice"><div className="personal-choice-icon blue"><Terminal/></div><div><h3>Write and run code</h3><p>Open your coding workspace and experiment.</p></div><ArrowRight className="choice-arrow"/></Link>
        <Link href="/academy/python-foundations" className="personal-choice"><div className="personal-choice-icon gold"><BookOpen/></div><div><h3>Start from the basics</h3><p>Understand programming with beginner-friendly explanations.</p></div><ArrowRight className="choice-arrow"/></Link>
        <Link href="/csc-mastery" className="personal-choice"><div className="personal-choice-icon gold"><GraduationCap/></div><div><h3>FUTA CSC Mastery Centre</h3><p>Study your complete lecture scheme with practical lessons and exam preparation.</p></div><ArrowRight className="choice-arrow"/></Link>
      </div>
    </section>
    <section className="personal-how"><div><span>MADE FOR BEGINNERS</span><h2>No experience needed.</h2><p>Every topic will be taught in small, clear steps. First understand the idea, then see it in action, practise it yourself and use it in a mini project.</p></div><div className="personal-steps"><div><b>01</b><span><strong>Understand</strong><small>Plain-language explanation and everyday examples.</small></span></div><div><b>02</b><span><strong>See it work</strong><small>Small examples explained line by line.</small></span></div><div><b>03</b><span><strong>Try it yourself</strong><small>Guided exercises with helpful feedback.</small></span></div><div><b>04</b><span><strong>Build something</strong><small>Practical projects that bring ideas together.</small></span></div></div></section>
    <footer className="personal-footer"><span>Syntax Studio</span><span>Simple learning. Real coding. Your pace.</span></footer>
    {notice&&<div className="personal-notice" role="status"><Smartphone size={18}/><span>{notice}</span><button onClick={()=>setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
  </main>;
}
