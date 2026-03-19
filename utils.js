// utilities & effects
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function normalizeAnswer(s){return (s||'').toString().trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’`]/g,'').replace(/[^a-z0-9\s-]/g,'').replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim();}
function formatTime(sec){const m=Math.floor(sec/60),s=sec%60;return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
async function loadJSON(path){const r=await fetch(path,{cache:'no-store'});if(!r.ok) throw new Error('Failed to load '+path);return await r.json();}
function flagUrl(alpha2){return `https://flagcdn.com/w640/${alpha2.toLowerCase()}.png`;}
function getDisplayNames(lang){try{if(Intl?.DisplayNames) return new Intl.DisplayNames([lang],{type:'region'});}catch(e){}return null;}

// simple confetti (lightweight)
const FX=(()=>{
  const cv=document.getElementById('fx');
  const ctx=cv.getContext('2d');
  let W,H,parts=[]; let running=false; let raf=0;
  function resize(){W=cv.width=innerWidth*devicePixelRatio;H=cv.height=innerHeight*devicePixelRatio;}
  function burst(x,y,count=80){for(let i=0;i<count;i++){parts.push({x:x*devicePixelRatio,y:y*devicePixelRatio,vx:(Math.random()-0.5)*8,vy:(Math.random()-1)*8,life:60+Math.random()*40,color:`hsl(${Math.random()*360},85%,65%)`,r:2+Math.random()*3});}
    if(!running){running=true;loop();}}
  function loop(){ctx.clearRect(0,0,W,H);parts.forEach(p=>{p.vy+=0.25;p.x+=p.vx;p.y+=p.vy;p.life--;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});
    parts=parts.filter(p=>p.life>0 && p.y<H+10);
    raf=requestAnimationFrame(()=>{if(parts.length||running){loop()}else{cancelAnimationFrame(raf);running=false;}});
  }
  addEventListener('resize',resize,{passive:true}); resize();
  return {burst};
})();
