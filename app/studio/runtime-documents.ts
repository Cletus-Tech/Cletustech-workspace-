export function createJavaScriptDocument(code: string): string {
  const serialized = JSON.stringify(code).split("<").join("\\u003c");
  const scriptEnd = "</scr" + "ipt>";
  return [
    "<!doctype html><html><body><script>",
    'const send=(type,text)=>parent.postMessage({source:"syntax-studio-sandbox",type,text:String(text)},"*");',
    'const safeConsole={log:(...a)=>send("output",a.join(" ")),info:(...a)=>send("output",a.join(" ")),warn:(...a)=>send("output","Warning: "+a.join(" ")),error:(...a)=>send("error",a.join(" "))};',
    "try{const source=" + serialized + ';const run=new Function("console",source);run(safeConsole);send("done","JavaScript finished.");}catch(error){send("error",error&&error.stack?error.stack:String(error));}',
    scriptEnd,
    "</body></html>"
  ].join("\n");
}

export function createSqlDocument(code: string): string {
  const serialized = JSON.stringify(code).split("<").join("\\u003c");
  const scriptEnd = "</scr" + "ipt>";
  return [
    '<!doctype html><html><body><script src="https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js"></script><script>',
    'const send=(type,text)=>parent.postMessage({source:"syntax-studio-sql",type,text:String(text)},"*");',
    'initSqlJs({locateFile:file=>"https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/"+file}).then(SQL=>{',
    'try{const db=new SQL.Database();const statements=db.exec(' + serialized + ');if(!statements.length){send("output","Query completed. No rows were returned.");}else{for(const result of statements){send("output",result.columns.join(" | "));for(const row of result.values)send("output",row.map(value=>value===null?"NULL":String(value)).join(" | "));}}send("done","SQL query finished.");}',
    'catch(error){send("error",error.message);}',
    '}).catch(error=>send("error","Could not load the SQL engine. Check your internet connection and try again. "+error.message));',
    scriptEnd,
    "</body></html>"
  ].join("\n");
}
