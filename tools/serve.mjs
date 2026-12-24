import http from "http";import fs from "fs";
fs.rmSync("fr",{recursive:true,force:true});fs.mkdirSync("fr");
const page=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8").replace("<head>",`<head><script>window.forceS=5</script>`);
http.createServer((q,r)=>{
  if(q.method!=="POST"){r.setHeader("content-type","text/html");return r.end(page)}
  const b=[];q.on("data",d=>b.push(d));q.on("end",()=>{fs.writeFileSync("fr/"+q.url.slice(1).replace(/[^\w.]/g,""),Buffer.concat(b));r.end("ok")});
}).listen(8791,"127.0.0.1");
