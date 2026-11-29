"use client";
/* eslint react/no-unescaped-entities: "off" */

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle2, Code2, Download, Play, RotateCcw, Terminal, Trash2, ExternalLink } from "lucide-react";

type Language="python"|"javascript"|"html"|"css"|"java"|"c"|"cpp"|"php"|"sql"|"typescript"|"kotlin"|"csharp";
type WorkerMessage={type:"ready"|"output"|"done"|"error";text?:string};
const templates:Record<Language,string>={
 python:'# Your first Python program\nname = "Developer"\nprint("Hello, " + name + "!")\n\nfor step in range(1, 4):\n    print("Practice session", step)',
 javascript:'// Your first JavaScript program\nconst name = "Developer";\nconsole.log("Hello, " + name + "!");\n\nfor (let step = 1; step <= 3; step++) {\n  console.log("Practice session", step);\n}',
 html:'<!doctype html>\n<html>\n  <head><title>My first page</title></head>\n  <body>\n    <h1>Hello, world!</h1>\n    <p>I am learning to build websites.</p>\n  </body>\n</html>',
 css:'body {\n  font-family: Arial, sans-serif;\n  background: #f1f5f9;\n  padding: 2rem;\n}\n\nh1 {\n  color: #5145cd;\n}',
 java:'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}',
 c:'#include <stdio.h>\n\nint main(void) {\n    printf("Hello, world!\\n");\n    return 0;\n}',
 cpp:'#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, world!" << endl;\n    return 0;\n}',
 php:'<?php\n$name = "Developer";\necho "Hello, " . $name . "!";\n?>',
 sql:'-- A simple SQL example\nSELECT "Hello, world!" AS message;',
 typescript:'const greeting: string = "Hello, world!";\nconsole.log(greeting);',
 kotlin:'fun main() {\n    println("Hello, world!")\n}',
 csharp:'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, world!");\n    }\n}'
};
const labels:Record<Language,string>={python:"Python 3",javascript:"JavaScript",html:"HTML",css:"CSS",java:"Java",c:"C",cpp:"C++",php:"PHP",sql:"SQL",typescript:"TypeScript",kotlin:"Kotlin",csharp:"C#"};
const runnable:Language[]=["python","javascript","html","css","sql"];
export default function CodeStudioPage(){
 const [language,setLanguage]=useState<Language>("python");
 const [code,setCode]=useState(templates.python);
 const [output,setOutput]=useState<string[]>(["Choose a language, edit the example and press Run."]);
 const [status,setStatus]=useState("Ready");
 const [preview,setPreview]=useState("");
 const [showPreview,setShowPreview]=useState(false);
 const [hydrated,setHydrated]=useState(false);
 const [saved,setSaved]=useState(false);
 const [keyboardOpen,setKeyboardOpen]=useState(true);
 const editorRef=useRef<HTMLTextAreaElement|null>(null);
 const workerRef=useRef<Worker|null>(null);
 const executionTimerRef=useRef<ReturnType<typeof setTimeout>|null>(null);
 const frameRef=useRef<HTMLIFrameElement|null>(null);
 const lines=useMemo(()=>code.split("\n").length,[code]);
 useEffect(()=>{
  const requestedLanguage=new URLSearchParams(window.location.search).get("language") as Language|null;
  const storedLanguage=localStorage.getItem("syntax-studio-language") as Language|null;
  const initialLanguage=requestedLanguage && Object.prototype.hasOwnProperty.call(templates,requestedLanguage)?requestedLanguage:storedLanguage;
  if(initialLanguage && Object.prototype.hasOwnProperty.call(templates,initialLanguage)){
   setLanguage(initialLanguage);
   setCode(localStorage.getItem("syntax-studio-code-"+initialLanguage)??templates[initialLanguage]);
  } else {
   const storedCode=localStorage.getItem("syntax-studio-code-python");
   if(storedCode) setCode(storedCode);
  }
  setHydrated(true);
 },[]);
 useEffect(()=>{
  if(!hydrated)return;
  localStorage.setItem("syntax-studio-language",language);
  localStorage.setItem("syntax-studio-code-"+language,code);
  setSaved(true);
 },[hydrated,language,code]);
 useEffect(()=>{
  const attachWorker=()=>{
   const worker=new Worker("/python-worker.js");workerRef.current=worker;
   worker.onmessage=(event:MessageEvent<WorkerMessage>)=>{const msg=event.data;if(msg.type==="ready")setStatus("Ready");if(msg.type==="output")setOutput(old=>[...old,msg.text??""]);if(msg.type==="done"||msg.type==="error"){if(executionTimerRef.current)clearTimeout(executionTimerRef.current);executionTimerRef.current=null;}if(msg.type==="done")setStatus("Finished");if(msg.type==="error"){setStatus("Error");setOutput(old=>[...old,msg.text??"Execution error"]);}};
   worker.onerror=()=>{if(executionTimerRef.current)clearTimeout(executionTimerRef.current);executionTimerRef.current=null;setStatus("Runtime unavailable");setOutput(old=>[...old,"Python runtime could not start. Check your internet connection and try again."]);};
  };
  attachWorker();
  return()=>{if(executionTimerRef.current)clearTimeout(executionTimerRef.current);workerRef.current?.terminate();workerRef.current=null;};
 },[]);
 function changeLanguage(value:Language){setLanguage(value);setCode(templates[value]);setOutput([value==="python"?"Python runs in a browser-based Python runtime.":value==="javascript"?"JavaScript runs inside an isolated browser frame.":value==="html"||value==="css"?"Your web page preview will appear here.":"This language's compiler/runtime is not connected yet. The starter code is provided for learning and editing."]);setPreview("");setShowPreview(false);setStatus("Ready");}
 function run(){
  setOutput([]);setStatus("Running");
  if(language==="python"){if(!workerRef.current){setStatus("Unavailable");setOutput(["Python runtime is not ready. Refresh and try again."]);return;}workerRef.current.postMessage({type:"run",code});executionTimerRef.current=setTimeout(()=>{workerRef.current?.terminate();workerRef.current=null;setStatus("Timed out");setOutput(old=>[...old,"This program took too long (8 seconds), so it was stopped to keep the editor responsive. Refresh the page to restart Python."]);},8000);return;}
  if(language==="javascript"){
   const safeCode=JSON.stringify(code).replace(/</g,"\\u003c");
   const srcdoc=`<!doctype html><html><body><script>
   const send=(type,text)=>parent.postMessage({source:"syntax-studio-sandbox",type,text:String(text)},"*");
   const safeConsole={log:(...a)=>send("output",a.join(" ")),info:(...a)=>send("output",a.join(" ")),warn:(...a)=>send("output","Warning: "+a.join(" ")),error:(...a)=>send("error",a.join(" "))};
   try{const source=${safeCode};const run=new Function("console",source);run(safeConsole);send("done","JavaScript finished.");}catch(error){send("error",error&&error.stack?error.stack:String(error));}
   <\/script></body></html>`;
   let jsTimer:number;
   const handler=(event:MessageEvent)=>{if(event.data?.source!=="syntax-studio-sandbox")return;if(event.data.type==="output")setOutput(old=>[...old,event.data.text]);if(event.data.type==="error"){window.clearTimeout(jsTimer);setStatus("Error");setOutput(old=>[...old,event.data.text]);}if(event.data.type==="done"){window.clearTimeout(jsTimer);setStatus("Finished");}};
   window.addEventListener("message",handler);if(frameRef.current)frameRef.current.srcdoc=srcdoc;jsTimer=window.setTimeout(()=>{if(frameRef.current)frameRef.current.srcdoc="";window.removeEventListener("message",handler);setStatus("Timed out");setOutput(old=>[...old,"JavaScript was stopped after 5 seconds to keep the workspace responsive."]);},5000);window.setTimeout(()=>{window.clearTimeout(jsTimer);window.removeEventListener("message",handler);},5100);return;
  }
  if(language==="sql"){
   const safeSql=JSON.stringify(code).replace(/</g,"\\u003c");
   const srcdoc=`<!doctype html><html><body><script src="https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js"><\\/script><script>
   const send=(type,text)=>parent.postMessage({source:"syntax-studio-sql",type,text:String(text)},"*");
   initSqlJs({locateFile:file=>"https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/"+file}).then(SQL=>{
    try{const db=new SQL.Database();const statements=db.exec(${safeSql});if(!statements.length){send("output","Query completed. No rows were returned.");}else{for(const result of statements){send("output",result.columns.join(" | "));for(const row of result.values)send("output",row.map(value=>value===null?"NULL":String(value)).join(" | "));}}send("done","SQL query finished.");}
    catch(error){send("error",error.message);}
   }).catch(error=>send("error","Could not load the SQL engine. Check your internet connection and try again. "+error.message));
   <\\/script></body></html>`;
   const handler=(event:MessageEvent)=>{if(event.data?.source!=="syntax-studio-sql")return;if(event.data.type==="output")setOutput(old=>[...old,event.data.text]);if(event.data.type==="error"){setStatus("Error");setOutput(old=>[...old,event.data.text]);}if(event.data.type==="done")setStatus("Finished");};
   window.addEventListener("message",handler);if(frameRef.current)frameRef.current.srcdoc=srcdoc;window.setTimeout(()=>window.removeEventListener("message",handler),10000);return;
  }
  if(language==="html"){setPreview(code);setShowPreview(true);setOutput(["HTML preview updated."]);setStatus("Preview ready");return;}
  if(language==="css"){const styleClose="<"+"/style>";const safeCss=code.split("<"+"/style").join("");const previewDoc="<!doctype html><html><head><style>"+safeCss+styleClose+"</head><body><h1>CSS preview</h1><p>Change your CSS to see how styles affect this sample page.</p><button>Sample button</button></body></html>";setPreview(previewDoc);setShowPreview(true);setOutput(["CSS preview updated using a sample page."]);setStatus("Preview ready");return;}
  setStatus("Runtime not connected");setOutput([`The ${labels[language]} editor is ready, but its secure execution engine has not been connected yet. Your code is not sent to an unsafe server.`]);
 }
 function insertKey(key:string){
  const el=editorRef.current;if(!el)return;
  const start=el.selectionStart;const end=el.selectionEnd;
  let insertion=key;let nextStart=start+key.length;
  if(key==="TAB"){insertion="    ";nextStart=start+4;}
  else if(key==="ENTER"){
   const line=code.slice(0,start).split(String.fromCharCode(10)).pop()??"";
   const indent=line.match(/^\s*/)?.[0]??"";
   insertion=String.fromCharCode(10)+indent+(line.trimEnd().endsWith("{")?"    ":"");
   nextStart=start+insertion.length;
  } else if(key==="BACKSPACE"){
   if(start===end&&start>0){setCode(code.slice(0,start-1)+code.slice(end));nextStart=start-1;}
   else{setCode(code.slice(0,start)+code.slice(end));nextStart=start;}
   requestAnimationFrame(()=>{el.focus();el.setSelectionRange(nextStart,nextStart);});return;
  } else if(key==="LEFT"||key==="RIGHT"){
   const pos=key==="LEFT"?Math.max(0,start-1):Math.min(code.length,end+1);
   el.focus();el.setSelectionRange(pos,pos);return;
  }
  setCode(code.slice(0,start)+insertion+code.slice(end));
  requestAnimationFrame(()=>{el.focus();el.setSelectionRange(nextStart,nextStart);});
 }
 function reset(){setCode(templates[language]);setOutput(["Starter example restored."]);setPreview("");setShowPreview(false);setStatus("Ready");}
 function downloadCode(){
  const extension:Record<Language,string>={python:"py",javascript:"js",html:"html",css:"css",java:"java",c:"c",cpp:"cpp",php:"php",sql:"sql",typescript:"ts",kotlin:"kt",csharp:"cs"};
  const blob=new Blob([code],{type:"text/plain;charset=utf-8"});
  const url=URL.createObjectURL(blob);const link=document.createElement("a");
  link.href=url;link.download=language==="html"?"index.html":language==="css"?"style.css":`main.${extension[language]}`;
  link.click();URL.revokeObjectURL(url);
 }
 return <main className="simple-studio">
  <header className="simple-studio-header"><Link href="/" className="personal-brand"><span className="personal-brand-mark">{"</>"}</span><span>Syntax Studio</span></Link><div className="simple-studio-head-actions"><Link href="/languages"><BookOpen size={15}/> Learning library</Link><Link href="/"><ArrowLeft size={15}/> Home</Link></div></header>
  <div className="simple-studio-content">
   <div className="simple-studio-title"><div><span>YOUR CODING WORKSPACE</span><h1>Write code. <em>See it work.</em></h1><p>Choose a language, edit the starter example and run it. You can experiment safely without setting up a computer.</p></div><div className="simple-runtime-status"><i className={status==="Error"?"error":""}/>{status}</div></div>
   <div className="simple-editor-toolbar"><label htmlFor="language-select">LANGUAGE</label><select id="language-select" value={language} onChange={e=>changeLanguage(e.target.value as Language)}>{Object.entries(labels).map(([key,value])=><option value={key} key={key}>{value}</option>)}</select><span className="simple-file-name">{saved?"Saved on this device":"Saving…"}</span><button onClick={downloadCode}><Download size={14}/> Download</button><button onClick={reset}><RotateCcw size={14}/> Reset</button><button className="simple-run" onClick={run}><Play size={14} fill="currentColor"/> Run</button></div>
    <section className="simple-code-editor">
<div className="simple-code-editor-heading"><span>CODE EDITOR</span><button type="button" onClick={()=>setKeyboardOpen(!keyboardOpen)}>{keyboardOpen?"Hide coding keys":"Show coding keys"}</button></div>
<textarea ref={editorRef} className="simple-code-textarea" value={code} readOnly={true} inputMode="none" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Code editor" />
{keyboardOpen ? <div className="simple-coding-keyboard" aria-label="Syntax Studio coding keyboard">
<div className="simple-key-row">
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("TAB")}>Tab</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("{}")}>{"{}"}</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("()")}>{"()"}</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("[]")}>{"[]"}</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("<>")}>{"<>"}</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("=")}>=</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("+")}>+</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("-")}>-</button>
</div>
<div className="simple-key-row">
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("*")}>*</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("/")}>/</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("%")}>%</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey(";")}>;</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey(":")}>:</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("'")}>'</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey('"')}>{"\""}</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey(String.fromCharCode(96))}>{"`"}</button>
</div>
<div className="simple-key-row">
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("_")}>_</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("&")}>&amp;</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("|")}>|</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("!")}>!</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("?")}>?</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey(",")}>,</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey(".")}>.</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("BACKSPACE")}>⌫</button>
</div>
<div className="simple-key-row">
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("LEFT")}>←</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("RIGHT")}>→</button>
<button type="button" onPointerDown={e=>e.preventDefault()} onClick={()=>insertKey("ENTER")}>↵ Enter</button>
</div>
</div> : null}
</section>
<section className="simple-output-card"><div className="simple-panel-heading"><span><Terminal size={15}/> {showPreview?"LIVE PREVIEW":"OUTPUT"}</span><button onClick={()=>{setOutput([]);setPreview("");setShowPreview(false);}} aria-label="Clear output"><Trash2 size={14}/></button></div>{showPreview?<iframe ref={frameRef} title="Code preview" sandbox="allow-scripts" srcDoc={preview} className="simple-preview-frame"/>:<><iframe ref={frameRef} title="JavaScript sandbox" sandbox="allow-scripts" className="simple-hidden-frame"/><div className="simple-output-body"><div className="simple-output-command">› run {labels[language]}</div>{output.map((line,index)=><pre key={index}>{line}</pre>)}{status==="Finished"&&<div className="simple-success"><CheckCircle2 size={14}/> Execution completed</div>}</div><div className="simple-output-foot"><span><i className={status==="Error"?"error":""}/>{status.toUpperCase()}</span><span>Local browser environment</span></div></>}</section>
   </div>
   <div className="simple-studio-help"><div><BookOpen/><span><b>Need to understand the code?</b><small>Lessons explain every line in simple language, with examples and practice.</small></span></div><Link href={language==="python"?"/academy/python-foundations":"/languages"}>{language==="python"?"Open beginner lesson":"Explore learning paths"} <ExternalLink size={14}/></Link></div>
   {!runnable.includes(language)&&<p className="simple-runtime-note">The editor supports this language's starter code. A secure compiler/runtime for running it is still being added; we won't pretend the code ran when it didn't.</p>}
   <div className="simple-mobile-note">Tip: on a phone, turn your device sideways for more room to edit code.</div>
  </div>
 </main>;
}
