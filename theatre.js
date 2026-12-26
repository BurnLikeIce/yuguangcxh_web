'use strict';
const fan=$('#fan'),stage=$('.stage'),sound=$('#sound');
let ctx,audible=false;
function tone(f=660){
 if(!audible)return;
 const t=ctx.currentTime;
 for(let i=0;i<3;i++){
  const o=ctx.createOscillator(),vol=ctx.createGain();
  o.frequency.value=f*[1,1.5,2][i];vol.gain.value=.0001;
  vol.gain.exponentialRampToValueAtTime(.064/(1+i),t+.045+i*.04);
  vol.gain.exponentialRampToValueAtTime(.0001,t+1.8);
  o.connect(vol).connect(ctx.destination);o.start(t);o.stop(t+1.9)
 }
}
sound.onclick=async()=>{
 if(!ctx)ctx=new AudioContext();
 await ctx.resume();audible=!audible;sound.setAttribute('aria-pressed',audible);
 sound.setAttribute('aria-label',sound.title=audible?'关闭音效':'开启音效');tone()
};
const cards=[
 ['ace','翻开人物牌',resume],
 ['king','企业微信 AI 客服',()=>project(1)],
 ['back','进入魔术剧场',()=>{location.hash='magic'}],
 ['lab','AI 实验室建设',()=>project(0)],
 ['jack','人生方向探索器',()=>project(2)]
];
let selected=0,swiped=false;
fan.classList.add('dealing');
fan.innerHTML=cards.map(([art,title],i)=>`<div class="slot" style="--delay:-${i*.91}s"><button aria-label="${title}"><span class="face ${art}"><i class="foil"></i></span><span class="face reverse"></span></button></div>`).join('');
const slots=all('.slot');
function position(){
 slots.forEach((el,i)=>{
  const p=(i-selected+7)%5-2;
  el.dataset.p=p;el.style.zIndex=5-Math.abs(p);
  el.firstElementChild.setAttribute('aria-label',(p?'切换到 · ':'')+cards[i][1]);
 });
 $('#openCard').textContent=cards[selected][1]
}
function chooseCard(i){
 selected=(i+5)%5;position();tone(440+selected*55);burst(stage,70)
}
position();
requestAnimationFrame(()=>requestAnimationFrame(()=>fan.classList.remove('dealing')));
slots.forEach((el,i)=>el.onclick=e=>{
 if(swiped&&e.detail)return;
 if(i!==selected)chooseCard(i);else revealCard()
});
function revealCard(){
 const el=slots[selected],fn=cards[selected][2];
 tone(550);burst(el,120);
 if(!reduce)el.firstElementChild.animate([{rotate:'y 0deg'},{rotate:'y 90deg',scale:1.1},{rotate:'y 0deg'}],{duration:460,easing:'ease-in-out'});
 setTimeout(fn,reduce?0:220)
}
$('#openCard').onclick=revealCard;
$('.next').onclick=()=>chooseCard(selected+1);
$('.prev').onclick=()=>chooseCard(selected-1);
document.addEventListener('keydown',e=>{
 if(panel.open||scrollY>innerHeight*.5||e.ctrlKey||e.altKey)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();chooseCard(selected+(e.key==='ArrowLeft'?-1:1))}
});
let start;
fan.onpointerdown=e=>{start=[e.clientX,e.clientY];swiped=false};
window.addEventListener('pointerup',e=>{
 if(!start)return;
 const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;chooseCard(selected+(dx<0?1:-1));setTimeout(()=>swiped=false,400)}
});
fan.onpointercancel=()=>start=null;
const dust=$('#dust'),g=dust.getContext('2d');
const flakes=Array.from({length:160},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
const star=document.createElement('canvas');star.width=star.height=48;
const brush=star.getContext('2d'),halo=brush.createRadialGradient(24,24,0,24,24,24);
halo.addColorStop(0,'#fff5cf');halo.addColorStop(.13,'#ffce70aa');halo.addColorStop(.43,'#ff8c2444');halo.addColorStop(1,'#fb560000');
brush.fillStyle=halo;brush.fillRect(0,0,48,48);
let w,h,mx=0,my=0,x=0,y=0,last=0;
function fit(){
 w=dust.clientWidth;h=dust.clientHeight;let d=Math.min(1.4,devicePixelRatio);
 dust.width=w*d;dust.height=h*d;g.setTransform(d,0,0,d,0,0)
}
fit();addEventListener('resize',fit);
$('#top').onpointermove=e=>{if(e.pointerType!=='mouse'||reduce)return;mx=e.clientX/w-.5;my=(e.clientY+scrollY)/h-.5};
$('#top').onpointerleave=()=>mx=my=0;
function draw(ms){
 requestAnimationFrame(draw);
 if(ms-last<30||scrollY>h||document.hidden||panel.open)return;
 last=ms;x+=(mx-x)*.085;y+=(my-y)*.085;
 fan.style.cssText='--rx:'+(-12*y)+'deg;--ry:'+18*x+'deg;--mx:'+(x+.5)*100+'%;--my:'+(y+.5)*100+'%;translate:'+x*11+'px '+y*9+'px';
 g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';
 for(const [a,b,r,c] of flakes){
  const xx=a*w+Math.sin(ms*.0004+c)*20*r-x*r*42, yy=((b*h-ms*.008*(1+r))%h+h)%h-y*r*20;
  g.globalAlpha=(.5+.43*Math.sin(ms*.0016+c))*r;
  const size=3+r*r*11;
  g.drawImage(star,xx-size/2,yy-size/2,size,size);
  if(r>.95){g.fillStyle='#ffda98';g.fillRect(xx-.4,yy-4,.8,8);g.fillRect(xx-4,yy-.4,8,.8)}
 }
}
if(!reduce)requestAnimationFrame(draw);
function burst(el,count){
 if(reduce)return;
 const b=el.getBoundingClientRect(),canvas=document.createElement('canvas');
 canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30';
 canvas.width=innerWidth;canvas.height=innerHeight;document.body.append(canvas);
 const c=canvas.getContext('2d'),t=performance.now(),rad=Math.min(430,innerWidth*.44);
 const particles=Array.from({length:count},()=>[Math.random()*6.283,Math.random(),Math.random()*16+5]);
 function play(ms){
  let p=Math.max(0,(ms-t)/1100);if(p>=1){canvas.remove();return}
  c.clearRect(0,0,canvas.width,canvas.height);c.globalCompositeOperation='lighter';
  for(const [a,r,size] of particles){
   const l=rad*(.2+r)*(1-(1-p)**3);
   c.globalAlpha=(1-p)**1.8;
   c.drawImage(star,b.left+b.width/2+Math.cos(a)*l,b.top+b.height/2+Math.sin(a)*l*.8+p*p*100,size,size)
  }requestAnimationFrame(play)
 }requestAnimationFrame(play)
}
// Both hands keep similar ranks and colours. Shuffle within each hand between rounds.
const table=$('#table'),trick=$('#trick'),hint=$('#hint');
let reveal=false,round=0;
const groups=[['K♠','J♦','Q♣','K♥','J♣'],['K♣','Q♥','J♠','K♦']];
function deal(){
 const row=groups[+reveal].slice();
 if(round)for(let i=row.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[row[i],row[j]]=[row[j],row[i]]
 }
 table.setAttribute('aria-label',row.join('，'));
 table.innerHTML=row.map(([rank,suit],i)=>{
  const k=i-(row.length-1)/2;
  return `<div class="trump" style="--r:${k*6}deg;--v:${3*k*k}%;--move:${-k*109}%"><div class="turn"><div class="face ${'♦♥'.includes(suit)?'red':''}"><b>${rank}<small>${suit}</small></b><i class="court court-${rank}"></i><b>${rank}<small>${suit}</small></b></div><div class="face reverse"></div></div></div>`
 }).join('')
}
deal();
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,reduce?0:ms));
trick.onclick=async()=>{
 trick.disabled=true;table.classList.add('gather');tone(329);
 hint.textContent=reveal?'重新洗牌中…':'默念那张牌，别移开视线。';
 await sleep(1040);
 if(!reduce)all('.trump').forEach((el,i)=>el.animate([{translate:'0 0'},{translate:(i%2?1:-1)*Math.min(140,w*.22)+'px -12px',rotate:(i%2?-18:18)+'deg'},{translate:'0 0'}],{duration:620,delay:i*32,easing:'ease-in-out'}));
 await sleep(780);reveal=!reveal;round++;deal();table.getBoundingClientRect();
 burst(table,240);tone(reveal?660:392);table.classList.remove('gather');
 await sleep(1050);
 hint.textContent=reveal?'你心里的那张牌，是不是消失了？':'再选一张，记住花色和点数。这次也别说出来。';
 trick.innerHTML=(reveal?'再玩一次':'我记住了')+arrow;trick.disabled=false
};

// Keep the small artwork until its replacement is decoded.
function sharpen(key) {
 const img = new Image();
 img.fetchPriority = key === 'ace' ? 'high' : 'low';
 img.src = 'assets/' + key + '.webp';
 img.decode().then(() => {
  document.documentElement.style.setProperty('--' + key + '-art', 'url("' + img.src + '")');
 }).catch(() => { /* The lightweight artwork still works offline. */ });
}
['ace','velvet','deck','lab'].forEach(sharpen);
const detailObserver = new IntersectionObserver(entries => {
 for (const entry of entries) {
  if (!entry.isIntersecting) continue;
  sharpen(entry.target.id === 'work' ? 'extra' : 'courts');
  detailObserver.unobserve(entry.target);
 }
}, {rootMargin:'70% 0px'});
detailObserver.observe($('#work'));
detailObserver.observe($('#magic'));
