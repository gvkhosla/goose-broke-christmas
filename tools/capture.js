// Runs in the page. Steps the game frame by frame and posts PNGs plus the soundtrack to serve.mjs.
// TAKE is "card" (5 s greeting), "play" and "phone" (10 s of play, wide and tall) or "art" (link preview image and icon).
(async()=>{
 window.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,200));
 const post=async(name,c)=>fetch("/"+name,{method:"POST",body:await new Promise(r=>c.toBlob(r))});
 let sd=12;Math.random=()=>{sd=(sd*16807)%2147483647;return sd/2147483647}; // every render comes out the same
 const SIGN="MADE BY @GEETKHOSLA";
 say=()=>{};
 if(TAKE==="art"){
  S=5;W=240;H=126;cv.width=1200;cv.height=630;cam=0;
  // sky and stars at this size, then the village pushed below the edge so rooftops frame the greeting
  ground=100;sky=paintSky();ground=152;extra=0;flyY=77;liftNow=0;T=1.35;phase="title";pt=5;snow=snow.filter((_,i)=>i<70).map((s,i)=>({...s,x:i*53%240,y:i*37%126}));
  moon={r:14,x:215,y:80};
  const H0=(i,x,w,h,ch,pr,prop,kind,dx)=>({i,x,w,h,ch,pr,prop,hit:0,col:HOUSECOL[i%5],done:0,mad:0,head:null,deco:{kind,x:dx}});
  houses=[H0(0,-14,64,24,20,46,"cat","choir",400),H0(1,58,70,22,50,20,"snow","tree",150),H0(3,172,80,25,54,24,"snow","cane",400)];
  letters=[];let n=0;[["MERRY CHRISTMAS",14],["HAPPY HOLIDAYS",33]].forEach(([l,y])=>[...l].forEach((ch,i)=>{if(ch!==" ")letters.push({ch,s:2,x:Math.round((240-tw(l,2))/2)+i*12,y,ty:y,vy:0,vx:0,col:TC[n%5],delay:0,n:n++})}));
  sleigh=()=>({x:14,y:80});window.footText=" ";honkAt=-9;draw();
  g.setTransform(5,0,0,5,0,0);speech("HONK!",79,71);
  await post("og.png",cv);
  const ic=mk(24,24),k=mk(192,192),old=g;g=ic.getContext("2d");R(0,0,24,24,"#352467");disc(17,8,13,"#532f78");
  g.drawImage(GOOSE[1],2,4);g.drawImage(HAT,9,1);for(const [x,y] of [[3,4],[6,10],[21,18],[4,16],[20,3]])R(x,y,1,1,"#fff");
  g=k.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(ic,0,0,192,192);await post("icon.png",k);g=old;return "art";
 }
 const D=TAKE==="card"?5:10,F=60,N=D*F,sr=48000,off=new OfflineAudioContext(1,D*sr,sr);let clock=0;
 noise=off.createBuffer(1,sr/2,sr);{const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 master=off.createGain();master.gain.value=.8;master.connect(off.destination);
 ac={get currentTime(){return clock},state:"running",createOscillator:()=>off.createOscillator(),createGain:()=>off.createGain(),createBufferSource:()=>off.createBufferSource()};
 soundOn=true;songKey="";T=0;cam=0;nextX=-30;houses=[];resize();const at=(i,t)=>i===Math.round(t*F),log=[];
 const finale=()=>{letters=[];gifts=[];pops=[];go("finale");window.footText=SIGN;for(const l of letters){l.delay=l.n*.008;l.y=-10;l.vy=260}firework(60,60);firework(W-70,50)};
 if(TAKE==="card"){window.footText="WISHING YOU ALL THE HO HO HO";go("title");for(const l of letters){l.delay=l.n*.022;l.y=-20}pt=.75}
 else{auto=false;go("play");auto=false;idle=0;liftNow=lift;score=9;for(let i=0;i<8;i++)litAt[lit++]=-9;charge=0;speed=50;cam=TAKE==="phone"?122:88}
 let tap=0;
 for(let i=0;i<N;i++){clock=i/F;
  if(TAKE==="card"){if(at(i,1.95))go("honk");if(at(i,3.05))finale();if(at(i,3.6))firework(W*.5,95);if(at(i,4.1))firework(W*.62,110);if(at(i,4.5)){firework(40,90);play("ho")}}
  else{idle=0;if(phase==="play"){if(mode>0){if(clock>tap&&houses.some(h=>!h.done&&!h.aimed&&h.x+h.ch-cam>30&&h.x+h.ch-cam<W-50)){tap=clock+.27;drop(true)}}else if(houses.some(h=>!h.done&&Math.abs(solve(h))<.6)){drop(true);log.push("drop "+clock.toFixed(2))}}
   if(mode>0&&!log.mode){log.mode=1;log.push("mode "+clock.toFixed(2))}
   if(at(i,8))finale();if(at(i,8.6))firework(W*.5,95);if(at(i,9.1))firework(W*.62,110)}
  update(1/F);draw();music();await post("f"+String(i).padStart(4,"0")+".png",cv);
 }
 const a=(await off.startRendering()).getChannelData(0);await fetch("/a.f32",{method:"POST",body:a.slice().buffer});return [TAKE,W,H,score,...log].join(" ");
})()
