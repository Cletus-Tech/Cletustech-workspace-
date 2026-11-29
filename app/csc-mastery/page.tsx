"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck, Code2, FileUp, GraduationCap, Layers3, Target } from "lucide-react";

export default function CSCMasteryPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [notice, setNotice] = useState("Upload your lecturer's original PDF to build the course from its exact contents.");
  function chooseFile(file?: File) {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setNotice("Please select the original lecture PDF in PDF format.");
      return;
    }
    setFileName(file.name);
    setFileSize((file.size / (1024 * 1024)).toFixed(2) + " MB");
    setNotice("PDF selected in this session. Its contents have not yet been extracted, so no chapters or lessons are being invented.");
  }
  const modules = [
    { icon: BookOpen, title: "Complete lecture coverage", copy: "Every chapter, heading, subtopic, definition and lecturer example, in the same order as the PDF." },
    { icon: Code2, title: "Practical-first lessons", copy: "Short explanations followed by worked examples, runnable code, outputs and hands-on tasks." },
    { icon: Target, title: "Topic mastery checks", copy: "Quick recall questions, coding exercises and a topic test before a topic is marked mastered." },
    { icon: ClipboardCheck, title: "Exam preparation", copy: "Mixed revision, timed practice and a mock exam built from the uploaded course material." },
  ];
  return <main className="csc-mastery-page">
    <header className="csc-mastery-header">
      <Link href="/" className="csc-back-link"><ArrowLeft size={17}/> Syntax Studio</Link>
      <span><GraduationCap size={17}/> FUTA COURSE SPACE</span>
    </header>
    <section className="csc-mastery-hero">
      <div className="csc-course-kicker">DEDICATED LECTURE-BASED LEARNING</div>
      <h1>CSC Mastery <em>Centre</em></h1>
      <p>A practical learning space built around your actual FUTA lecture notes. Cover the entire scheme, practise each concept and prepare for the examination topic by topic.</p>
      <div className="csc-course-tags"><span>Full syllabus</span><span>Practical focused</span><span>Exam preparation</span></div>
    </section>
    <section className="csc-upload-panel">
      <div className="csc-upload-icon"><FileUp size={24}/></div>
      <div className="csc-upload-copy">
        <span className="csc-small-label">START WITH YOUR ORIGINAL MATERIAL</span>
        <h2>Bring in your CSC lecture PDF</h2>
        <p>The original PDF is required before I can accurately list every chapter and create lessons without skipping or inventing content.</p>
        {fileName ? <div className="csc-file-selected"><CheckCircle2 size={17}/><span><strong>{fileName}</strong><small>{fileSize} · selected in this session</small></span></div> : null}
        <button className="csc-upload-button" onClick={() => inputRef.current?.click()}><FileUp size={16}/> {fileName ? "Choose PDF again" : "Select original CSC PDF"}</button>
        <input ref={inputRef} type="file" accept="application/pdf,.pdf" hidden onChange={e => chooseFile(e.target.files?.[0])}/>
        <small className="csc-upload-notice">{notice}</small>
      </div>
    </section>
    <section className="csc-learning-section">
      <div className="csc-section-eyebrow"><Layers3 size={15}/> HOW THE CENTRE WORKS</div>
      <h2>One complete learning cycle for every topic</h2>
      <div className="csc-module-grid">
        {modules.map((item, index) => { const Icon = item.icon; return <article className="csc-module-card" key={item.title}><div className="csc-module-top"><span>0{index + 1}</span><Icon size={20}/></div><h3>{item.title}</h3><p>{item.copy}</p></article>; })}
      </div>
    </section>
    <section className="csc-method-panel">
      <div><span className="csc-small-label">LESSON FORMAT</span><h2>Brief theory. More doing.</h2><p>Each topic will use a consistent structure, keeping explanations concise and giving most of the learning time to practical work.</p></div>
      <ol><li><b>01</b><span><strong>Quick explanation</strong><small>Meaning, key terms and essential rules.</small></span></li><li><b>02</b><span><strong>Demonstration</strong><small>Step-by-step example and expected output.</small></span></li><li><b>03</b><span><strong>Your practical task</strong><small>Complete it in the Syntax Studio editor.</small></span></li><li><b>04</b><span><strong>Mastery check</strong><small>Questions and a practical assessment.</small></span></li></ol>
    </section>
    <footer className="csc-mastery-footer">Syntax Studio <span>FUTA CSC · Your course, fully covered.</span></footer>
  </main>;
}
