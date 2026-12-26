'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const arrow='<svg><use href="#arrow"/></svg>';
const jobs=[
 ['2026.06 起','钛和检测认证集团','AI 产品经理','负责食农业务的实验室信息管理系统（LIMS）和集团重点 AI 应用。从现场访谈、产品设计到联调验收，也独立开发并部署客服和报告审核应用。'],
 ['2026.01 — 2026.05','杭州弸弸科技有限公司','合伙人','为 AI 漫剧与企业 AI 应用设计方案、验证可行性，统筹校企合作中的培训、制作和交付。'],
 ['2025.06 — 2026.01','乘势人工智能（杭州）有限公司','AI 产品经理','研发企业 AI 课程与教学智能体，为管理层和一线员工开展应用培训。'],
 ['2023.07 — 2025.04','杭州东方通信软件技术有限公司','AI 产品经理','参与运营商通信保障、政企运维的大模型应用项目，承担产品方案设计、实施推进、客户演示和培训。']
];
const projects=[
 {name:'AI 实验室建设',art:'lab',render:lab,tag:'10 ♠　/　LAB SYSTEMS',role:'产品管理 · 审核应用独立开发',short:'从仪器采集、记录回填到报告审核',cta:'看实验流程',summary:'主导原始记录回填方案，参与仪器监控评审，独立开发部署报告审核应用并推进系统联调。'},
 {name:'企业微信 AI 客服',art:'king',render:service,tag:'K ♣　/　ENTERPRISE AI',role:'项目负责人 · 独立开发与部署',short:'在一次对话里解决咨询、登记故障',cta:'看客服设计',summary:'独立开发部署客服与管理后台，组织业务试用，设计问题澄清、确认登记和知识审核流程。'},
 {name:'人生方向探索器',art:'jack',render:pathway,init:walk,tag:'J ♥　/　LIFE DESIGN',role:'创始人 · 独立设计、开发与推广',short:'从一场读书会长出来的探索地图',cta:'走进线索森林',summary:'独立完成产品定位、探索流程设计、开发上线与推广，组织线下分享和体验。'},
 {name:'自生长知识库',art:'tree',render:library,init:connect,tag:'9 ♥　/　KNOWLEDGE',role:'个人工具 · 工作流设计',short:'把收藏、文档和图片整理成主题笔记',cta:'翻开知识库',summary:'将资料导入、图文识别、去重与来源追溯整理成可复用的本地知识库工具。'},
];
$('.jobs').innerHTML=jobs.map(([time,company,role,body])=>`<article class="job"><time>${time}</time><h3>${company}</h3><strong>${role}</strong><p>${body}</p></article>`).join('');
$('.gallery').innerHTML=projects.map(p=>`<button class="project"><span class="art ${p.art}"><i class="foil"></i></span><span class="serial">${p.tag}</span><h3>${p.name}</h3><p>${p.short}</p><span class="line">${p.cta} ${arrow}</span></button>`).join('');
const panel=$('#panel'),inside=$('#inside');
function show(html,type=''){
 panel.className=type;inside.innerHTML=html;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;$('#close').focus({preventScroll:true})
}
function project(i){
 const p=projects[i],next=(i+1)%projects.length;
 const intro=`<div class="micro">${p.tag}</div><h2 id="heading">${p.name}</h2><div class="role">${p.role}</div>`;
 show(`<div class="folio">${p.render(intro)}</div><button class="turnPage">下一件作品 · ${projects[next].name} ${arrow}</button>`,'case '+p.art+'View');
 $('.turnPage').onclick=()=>project(next);
 p.init?.(0)
}
all('.project').forEach((el,i)=>el.onclick=()=>project(i));

function lab(intro){
 const tracks=[
 ['仪器监控','需求与交互评审','一天内看每台仪器的运行时段，跨天看每天做了多少针。我参与设计这两种视图，验收时还要确认刚做完的一针能出现在页面上。'],
 ['原始记录回填','主导业务规则与方案设计','同一个样品做两次平行实验，两个结果必须落在各自那一行。我和检测人员逐项核对取数规则，再和研发一起验证缺数据时系统会怎么处理。'],
 ['报告智能审核','独立开发、部署审核应用','我独立开发并部署审核应用，让审核员能从差异明细跳到批注原文。2026 年 11 月，测试环境已跑通实单送审和结果回传，最终结论由审核员确认。']
 ];
 return `<div class="labhead">${intro}<p>我负责食农检测业务的实验室信息管理系统（LIMS）。一份样品从上机到出报告，要经过哪些检查？</p></div>
 <div class="tracks">${tracks.map(([title,role,story],i)=>`<article><svg viewBox="0 0 220 76" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${[
 '<path d="M0 59H24L35 44 44 58H72L81 10 89 60H117L124 39 133 59H152L166 25 174 59H220"/><path opacity=".32" d="M0 18H220M0 38H220M0 58H220"/>',
 '<path d="M10 18H61L81 30H112M10 57H61L81 45H112M114 10H206V66H114ZM114 38H206M147 10V66M159 24H192M159 52H180"/><circle cx="24" cy="18" r="5"/><circle cx="24" cy="57" r="5"/>',
 '<path d="M58 5H119L137 23V68H58ZM118 5V24H137M71 21H103M71 35H116M71 48H104M71 58H99M145 48L165 68"/><circle cx="131" cy="36" r="18"/><path d="M122 35L129 42 139 30"/>'
 ][i]}</svg><small>0${i+1} / ${role}</small><h3>${title}</h3><p>${story}</p></article>`).join('')}</div>`
}
function service(intro){
 return `<div class="serviceBody">${intro}<p>同事在企微里说一句「用不了」，接下来可能只需要一条操作说明，也可能要请研发排查。</p><p>我把咨询和报障放在同一个入口。客服先问清楚情况，能回答就直接答。确实需要跟进时，员工可以改写摘要、补充图片，也可以取消登记。</p><p>我独立开发了客服应用和管理后台，组织业务试用。产品经理修订过的答案经审核后，能用于下一次咨询。</p></div>
 <div class="receipt"><small>登记流程示意</small><div class="bubble">提交流程时，页面一直在转圈。</div><div class="bubble reply">是在点击提交之后吗？可以发一张截图，方便同事排查。</div><div class="bubble">对，点了两次都没成功。</div><div class="slip"><strong>故障登记</strong><span>提交后页面持续加载，重复操作仍未成功。</span><small>等待本人确认</small></div></div>`
}
function pathway(intro){
 return `<div class="route"><div class="trail">${['线索森林','假设工坊','证据灯塔'].map((s,i)=>`<button data-stop="${i}">${s}</button>`).join('')}</div></div>
 <div class="routeCopy">${intro}<p>读书会里，聊一件具体的小事，比直接回答「你想做什么」容易得多。我把这些提问做成小程序，让人能在地图上回到自己的答案。</p><div class="entry" aria-live="polite"></div><button class="line onward"></button></div>`
}
function walk(i){
 const stops=[['从一件小事开始','最近一次忘记看时间，是在做什么？写下那一刻，再找找里面有哪些你喜欢做、擅长做、真正在意的事。'],['给方向一次试跑','如果你想试试做老师，先约两位朋友，用半小时讲一件自己很熟悉的事。'],['带着证据回来','试过以后，你还想再讲一次吗？把最投入的时刻和别人给你的反馈记下来，再决定下一次要改什么。']];
 all('[data-stop]').forEach((b,k)=>{b.setAttribute('aria-pressed',k===i);b.onclick=()=>walk(k)});
 $('.entry').innerHTML=`<small>0${i+1} / 03</small><h3>${stops[i][0]}</h3><p>${stops[i][1]}</p>`;
 $('.onward').innerHTML=(i===2?'回到森林':'下一站')+arrow;$('.onward').onclick=()=>walk((i+1)%3)
}
function library(intro){
 return `<div class="libIntro">${intro}<p>收藏时记得住标题，几个月后，常常只记得一个词。我把 IMA 收藏、网页和本地文件整理到一起，保留图片、出处和笔记之间的联系。</p></div>
 <div class="shelf">${['收藏原文','识别图文','主题笔记','回到出处'].map((s,i)=>`<button>0${i+1}<span>${s}</span></button>`).join('')}</div><div id="excerpt" aria-live="polite"></div>`
}
function connect(i){
 const notes=[['先把原文留下来','导入文章时，把正文、图片和来源放在一起。重复收藏的同一篇文章只留一份。'],['让图片里的字也能搜到','一张写满步骤的长图，只有标题能搜到还不够。我把图片里的文字也提取出来，保留原图供对照。'],['一篇文章可以属于多个主题','比如一篇讲网页动画的文章，既可以放进前端设计笔记，也能为一次动手做网页的工作坊提供参考。'],['把原文和自己的判断分开','从主题笔记点回文章，就能核对一句话是谁说的。只有标题或摘要的资料，单独标出来，留待补全。']];
 all('.shelf button').forEach((b,k)=>{b.onclick=()=>connect(k);b.setAttribute('aria-pressed',i===k)});
 $('#excerpt').innerHTML='<h3>'+notes[i][0]+'</h3><p>'+notes[i][1]+'</p>'
}
function resume(){
 show(`<img class="headshot" alt="崔小虎" src="assets/portrait.webp"><div class="micro">CUI XIAOHU &nbsp; / &nbsp; 2026</div>
 <h2 id="heading">崔小虎</h2><strong>AI 产品经理　·　独立开发者　·　创作者</strong>
 <p>杭州电子科技大学 · 软件工程本科（2016 — 2021）<br>产品设计、前后端开发、数据库设计、接口集成、部署与业务验收。</p>
 <h3 class="brief">职业经历</h3>
 ${jobs.map(([time,company,role,body])=>`<div class="mini"><time>${time}</time><div><b>${company}</b> · ${role}<p>${body}</p></div></div>`).join('')}
 <h3 class="brief">代表作品</h3>
 ${projects.map(p=>`<div class="mini"><b>${p.name}</b><div><strong>${p.role}</strong><p>${p.summary}</p></div></div>`).join('')}
 <h3 class="brief">活动与课程</h3><p>青年成长社群联合主理人。组织 AI 视频接龙共创、个人网页工作坊、OpenClaw 分享和 AI 科普沙龙，带领《如何找到想做的事》读书会，组织「人生方向探索器」线下体验。</p>
 <button class="print">打印 / 保存为 PDF</button>`);
 $('.print').onclick=()=>window.print()
}
all('[data-resume]').forEach(el=>el.onclick=resume);
$('[data-writing]').onclick=()=>show(`<div class="micro">屿光聊AI　·　2026.08.04　·　节选</div><h2 id="heading">AI 正在减少岗位之间的交接</h2>
<p>在分工明确的公司里，很多工作本来就需要多人配合。市场人员想看一次活动的转化情况，要先把需求交给数据分析师；产品经理想验证一个页面，要经过设计和开发；客服发现用户集中抱怨某个功能，还要把问题整理后转给运营或产品团队。</p>
<p>这些安排有专业上的理由，但每次转交都会带来额外工作。发起人要解释背景、整理材料、确认口径、等待排期，接手的人做完以后，双方还要核对结果。只要理解出现偏差，这个过程就会再来一遍。</p><p>时间就消耗在这里。</p><p><strong>很多人每天觉得忙，时间未必都花在解决问题上，也可能花在等待别人接手，以及让别人重新理解问题。</strong></p>`);
$('#close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel&&e.target!==inside&&e.clientX!==0){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}};
const menu=$('#menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const sections=all('section'),links=all('nav a');
function current(){
 $('header').classList.toggle('cover',scrollY>30);
 const visible=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.45).pop();
 links.forEach(el=>el.classList.toggle('on',el.hash==='#'+visible?.id))
}
current();addEventListener('scroll',current,{passive:true});
const observer=new IntersectionObserver(items=>items.forEach(it=>{if(it.isIntersecting){it.target.classList.remove('waiting');observer.unobserve(it.target)}}));
all('.identity,.job,.project,.program,.show').forEach(el=>{el.classList.add('inview','waiting');observer.observe(el)});
let timeout;
$('.copy').onclick=async()=>{
 let ok=false;
 try{await navigator.clipboard.writeText('屿光聊AI');ok=true}
 catch{const el=document.createElement('textarea');el.value='屿光聊AI';el.style.cssText='position:fixed;top:0;opacity:0';document.body.append(el);el.select();ok=document.execCommand('copy');el.remove()}
 $('#toast').textContent=ok?'已复制「屿光聊AI」':'请在微信搜索「屿光聊AI」';clearTimeout(timeout);timeout=setTimeout(()=>$('#toast').textContent='',2800)
};

const programs=[
 ['视频共创','脑洞大开 · AI 共创小会第 3 期','一只猫坐在热气球的吊篮里，接下来会发生什么？大家一人续写一段，用 AI 把各自的剧情做成镜头，最后拼成了 43 秒的短片《热气球坠落事件》。'],
 ['网页工作坊','Vibe Coding · 手把手制作个人网页','「你平时怎么介绍自己？」我从这个问题讲起，带大家想清楚网页给谁看、对方关心什么，再用 AI 生成第一版，边看边改。'],
 ['OpenClaw','从零打造你的私人 AI 助手','从安装 OpenClaw 讲到给助手添加技能。我用查资料、整理文件这些日常任务，解释它怎么记住偏好、调用工具。'],
 ['科普沙龙','普通人在 AI 时代有哪些新机会','大模型、智能体和日常用的 AI 应用有什么区别？我用播客和视频举例，聊这些工具能帮个人做什么，又会怎样改变工作。'],
 ['主题读书会','《如何找到想做的事》','我为读书会准备了五期播客和三份问题清单。大家回顾自己的经历，分别找出喜欢的事、擅长的事和看重的事。'],
 ['线下体验','人生方向探索器 · 产品分享','我把读书会里的提问做成了小程序，也组织了线下分享和体验。在「线索森林」里，可以从一件难忘的小事出发，看看哪些兴趣和特长反复出现。']
];
$('#lineup').innerHTML=programs.map(([type,title,more],k)=>
 `<details name="program" ${k?'':'open'}><summary><small>${type}</small><span>${title}</span></summary><p>${more}</p></details>`
).join('');
