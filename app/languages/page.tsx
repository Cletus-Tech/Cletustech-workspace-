"use client";
/* eslint react/no-unescaped-entities: "off" */

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Braces, Code2, Globe, Search, Smartphone, Terminal } from "lucide-react";

const languages=[
 {name:"Python",tag:"PY",kind:"Programming",level:"Beginner friendly",description:"Start with simple instructions, variables, decisions, loops and useful programs.",tone:"python",status:"Ready to learn",href:"/academy/python-foundations"},
 {name:"JavaScript",tag:"JS",kind:"Programming",level:"Beginner friendly",description:"Make websites interactive and learn the language of the modern web.",tone:"javascript",status:"Intro lesson available",href:"/learn/javascript"},
 {name:"HTML",tag:"HTML",kind:"Web development",level:"Beginner friendly",description:"Structure web pages with headings, paragraphs, images, links and forms.",tone:"html",status:"Intro lesson available",href:"/learn/html"},
 {name:"CSS",tag:"CSS",kind:"Web development",level:"Beginner friendly",description:"Style web pages with colour, spacing, layouts, responsive design and animation.",tone:"css",status:"Intro lesson available",href:"/learn/css"},
 {name:"Java",tag:"JV",kind:"Programming",level:"Beginner to advanced",description:"Learn object-oriented programming and build structured applications.",tone:"java",status:"Intro lesson available",href:"/learn/java"},
 {name:"C",tag:"C",kind:"Programming",level:"Beginner to advanced",description:"Understand the foundations of programming, memory and efficient code.",tone:"c",status:"Intro lesson available",href:"/learn/c"},
 {name:"C++",tag:"C++",kind:"Programming",level:"Beginner to advanced",description:"Build on C with object-oriented programming and powerful abstractions.",tone:"cpp",status:"Intro lesson available",href:"/learn/cpp"},
 {name:"PHP",tag:"PHP",kind:"Web development",level:"Beginner to advanced",description:"Learn server-side programming and how dynamic websites work.",tone:"php",status:"Intro lesson available",href:"/learn/php"},
 {name:"SQL",tag:"SQL",kind:"Databases",level:"Beginner friendly",description:"Store, organise and retrieve information from relational databases.",tone:"sql",status:"Intro lesson available",href:"/learn/sql"},
 {name:"TypeScript",tag:"TS",kind:"Programming",level:"Intermediate",description:"Write safer JavaScript with types and better developer tools.",tone:"typescript",status:"Intro lesson available",href:"/learn/typescript"},
 {name:"Kotlin",tag:"KT",kind:"Mobile development",level:"Beginner to advanced",description:"Explore modern Android development and application logic.",tone:"kotlin",status:"Intro lesson available",href:"/learn/kotlin"},
 {name:"C#",tag:"C#",kind:"Programming",level:"Beginner to advanced",description:"Build applications with Microsoft's modern object-oriented language.",tone:"csharp",status:"Intro lesson available",href:"/learn/csharp"}
];

export default function LanguagesPage(){
 const [search,setSearch]=useState("");
 const [filter,setFilter]=useState("All");
 const visible=useMemo(()=>languages.filter(item=>(filter==="All"||item.kind===filter)&&(item.name+" "+item.description).toLowerCase().includes(search.toLowerCase())),[search,filter]);
 return <main className="language-page">
  <header className="language-header"><Link href="/" className="personal-brand"><span className="personal-brand-mark">{"</>"}</span><span>Syntax Studio</span></Link><Link href="/" className="language-back"><ArrowLeft size={15}/> Home</Link></header>
  <section className="language-intro"><span>YOUR LEARNING LIBRARY</span><h1>Choose what<br/><em>you want to learn.</em></h1><p>Every language will have a clear beginner path, simple explanations, examples, practice and projects. You do not need previous coding experience.</p><div className="language-search"><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search languages..." aria-label="Search languages"/></div></section>
  <section className="language-listing"><div className="language-filters">{["All","Programming","Web development","Databases","Mobile development"].map(item=><button key={item} className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item}</button>)}</div><div className="language-grid">{visible.map(item=><article className="language-card" key={item.name}><div className={"language-mark "+item.tone}>{item.tag}</div><div className="language-card-main"><div className="language-card-meta"><span>{item.kind}</span><span>{item.level}</span></div><h2>{item.name}</h2><p>{item.description}</p><div className="language-card-bottom"><small className={item.name==="Python"?"ready":""}>{item.status}</small><Link href={item.href} aria-label={"Open "+item.name}><ArrowRight size={17}/></Link></div></div></article>)}</div>{visible.length===0&&<div className="language-empty">No matching language. Try another search.</div>}</section>
  <div className="language-note"><Smartphone/><div><b>Designed for your phone too.</b><p>Choose a language, read the lesson and open the editor without navigating through complicated menus.</p></div></div>
 </main>;
}
