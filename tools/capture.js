(async()=>{
 window.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,200));
 const D=5,F=60,N=D*F,sr=48000,off=new OfflineAudioContext(1,D*sr,sr);let clock=0;
 noise=off.createBuffer(1,sr/2,sr);{const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 master=off.createGain();master.gain.value=.8;master.connect(off.destination);
 ac={get currentTime(){return clock},state:"running",createOscillator:()=>off.createOscillator(),createGain:()=>off.createGain(),createBufferSource:()=>off.createBufferSource()};
 say=()=>{};soundOn=true;songKey="";T=0;
 // seeded so every take is the same
 let sd=12;Math.random=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 cam=0;nextX=-30;houses=[];resize();go("title");for(const l of letters){l.delay=l.n*.022;l.y=-20}pt=.75;
 for(let i=0;i<N;i++){const t=i/F;clock=t;
  if(i===Math.round(1.95*F))go("honk");
  if(i===Math.round(3.05*F)){letters=[];go("finale");window.footText="MADE WITH LOVE BY @GEETKHOSLA + PI :)";for(const l of letters){l.delay=l.n*.008;l.y=-10;l.vy=260}firework(60,60);firework(W-70,50)}
  if(i===Math.round(3.6*F))firework(W*.5,95);if(i===Math.round(4.1*F))firework(W*.62,110);if(i===Math.round(4.5*F)){firework(40,90);hoAt=T;play("ho")}
  update(1/F);draw();music();
  const b=await new Promise(r=>cv.toBlob(r));await fetch("/f"+String(i).padStart(4,"0")+".png",{method:"POST",body:b});
 }
 const a=(await off.startRendering()).getChannelData(0);await fetch("/a.f32",{method:"POST",body:a.slice().buffer});return [W,H,S,cv.width,cv.height].join()
})()
