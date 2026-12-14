{
const page=document.body.dataset.page;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer: fine)').matches;
const NAV=[['news','News'],['blog','Blog'],['owners','Who owns who'],['reviews','Reviews'],['slots','Slot index'],['safer','Safer gambling']];
const href=p=>p==='index'?'index.html':p+'.html';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const grp=id=>GROUPS.find(g=>g.id===id);
const initials=n=>n.replace(/[^A-Za-z0-9 ]/g,'').split(' ').map(w=>w[0]).join('').slice(0,3).toUpperCase();
const mono=b=>LOGOS[b.id]?`<img class="blogo" src="${LOGOS[b.id]}" alt="${b.n} logo">`:`<span class="mono" style="background:${COL[b.g]}">${initials(b.n)}</span>`;
const domain=u=>u.replace(/^https?:\/\/(www\.)?/,'').split('/')[0];
const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const tilts=['-1.5','1','-0.5','2','-2','0.8'];

const logo=()=>`<a class="logo" href="index.html" aria-label="GamePlay Insider home"><svg class="mark" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gpg" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="56" y2="58"><stop offset="0" stop-color="#0e82ff"/><stop offset=".55" stop-color="#bc50ff"/><stop offset="1" stop-color="#ff308a"/></linearGradient></defs><g fill="none" stroke="url(#gpg)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M44.7 15.9A19 19 0 1 0 50.8 27H29V59"/></g></svg><span class="word">GAMEPLAY <i>INSIDER</i></span></a>`;

document.getElementById('top').innerHTML=`<div class="adbar">18+ only. Please gamble responsibly. <a href="https://www.begambleaware.org" target="_blank" rel="noopener">BeGambleAware.org</a>. Some links on this site are affiliate links.</div><header class="top"><div class="wrap">${logo()}<nav class="nav">${NAV.map(n=>`<a href="${href(n[0])}"${(page===n[0]||(page==='post'&&n[0]==='blog'))?' class="on"':''}>${n[1]}</a>`).join('')}</nav><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div><div class="drawer" id="drawer">${[['index','Home'],...NAV].map(n=>`<a href="${href(n[0])}">${n[1]}</a>`).join('')}</div></header>`;
document.getElementById('foot').innerHTML=`<footer><div class="wrap"><p class="bigline">Insider knowledge. <span>Outsider honesty.</span></p><div class="cols"><div><p><span class="age">18+</span>Independent news, guides and reviews about the UK gambling market. We are not an operator and do not take bets. Some links are affiliate links: if you sign up through them we may earn a commission, at no cost to you. This never changes how we review. Some blog posts are drafted with AI help from the sources listed under them.</p><p>If gambling stops being fun, stop. National Gambling Helpline: 0808 8020 133, free, 24 hours a day.</p></div><div><h4>Explore</h4>${NAV.slice(0,5).map(n=>`<a href="${href(n[0])}">${n[1]}</a>`).join('')}</div><div><h4>Safer gambling</h4><a href="https://www.begambleaware.org" target="_blank" rel="noopener">BeGambleAware</a><a href="https://www.gamstop.co.uk" target="_blank" rel="noopener">GAMSTOP</a><a href="https://www.gamcare.org.uk" target="_blank" rel="noopener">GamCare</a><a href="safer.html">Our safer gambling page</a></div><div><h4>Check a site</h4><a href="https://www.gamblingcommission.gov.uk/public-register" target="_blank" rel="noopener">UKGC public register</a></div></div><p class="legal">© ${new Date().getFullYear()} GamePlay Insider. All brand names belong to their owners. For adults aged 18 and over in Great Britain.</p></div></footer>`;
const burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
burger.addEventListener('click',()=>{const o=drawer.classList.toggle('open');burger.setAttribute('aria-expanded',o)});

async function load(path,fallback){return (path.includes('news')?window.NEWS_DATA:window.POSTS_DATA)||fallback}

function newsRow(x){
return `<a class="row" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="when">${esc(x.label||fmt(x.date))}</span><span class="what"><span class="tag">${esc(x.tag)}</span><b>${esc(x.title)}</b>${x.summary?`<span class="muted">${esc(x.summary)}</span>`:''}<span class="via">via ${esc(x.source)}</span></span></a>`;
}
function zine(p,i){
return `<a class="zine" href="post.html#${esc(p.slug)}" style="transform:rotate(${tilts[i%tilts.length]}deg)"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p><span class="go">Read it</span></a>`;
}
function affBtn(b){
const u=AFF[b.id];
if(u)return `<a class="btn grad mag" href="${u}" target="_blank" rel="sponsored nofollow noopener">Visit ${b.n}</a><div class="small">Ad. 18+. New customers only. T&amp;Cs apply. BeGambleAware.org</div>`;
return `<span class="btn off" aria-disabled="true">Offer link coming soon</span>`;
}
function slip(b){
const g=grp(b.g),r=REVIEWS[b.id]||{},done=r.done||[],n=done.length,all=n===TESTS.length&&r.score!=null;
return `<div class="slip"><div class="slip-top">${mono(b)}<div><h3>${b.n}</h3><div class="muted sm">Owned by <a class="lnk" href="owners.html#${b.id}">${g.n}</a></div></div><span class="stamp${all?' scored':''}">${all?r.score+'/10':'In progress'}</span></div><div class="pills">${b.t.map(t=>'<span>'+t+'</span>').join('')}</div><div class="cut"></div><div class="prog"><span>${n} of ${TESTS.length} tests done</span><div><i style="width:${n/TESTS.length*100}%"></i></div></div><ul class="check">${TESTS.map((t,i)=>`<li${done.includes(i)?' class="ok"':''}><i></i>${t}</li>`).join('')}</ul>${r.post?`<a class="lnk sm" href="post.html#${r.post}">Read the full review</a>`:''}<div class="slip-foot">${affBtn(b)}</div></div>`;
}
function slotRow(g){
return `<div class="srow" data-peek="${GAMES.indexOf(g)}"><span class="sname">${g.n}</span><span class="sprov">${g.p}</span><span class="smech">${g.m}</span><span class="svol">${g.v?g.v+' volatility':'Volatility: see info screen'}</span><span class="sfeat">${g.f}</span><span class="sart" style="background:${g.c}">${SYM[g.s]}</span></div>`;
}
function strip(end){
const a=[];for(let i=0;i<21;i++)a.push(REEL[Math.floor(Math.random()*REEL.length)]);a.push(...end);
return a.map(s=>`<div class="cell">${SYM[s]}</div>`).join('');
}
function head(title,outline,text){
return `<section class="pagehead"><div class="wrap"><h1>${title} <span class="o">${outline}</span></h1>${text?`<p>${text}</p>`:''}</div></section>`;
}
function chips(id,list){return `<div class="filters" id="${id}">${list.map((t,i)=>`<button class="fchip${i?'':' on'}" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`}
function filterWire(boxId,listId,items,render,test,searchId,key){
const box=document.getElementById(boxId);if(!box)return;
const list=document.getElementById(listId);const search=searchId?document.getElementById(searchId):null;let cur='All';
const draw=()=>{const q=search?search.value.trim().toLowerCase():'';list.innerHTML=items.filter(x=>(cur==='All'||test(x,cur))&&(!q||String(x[key||'n']).toLowerCase().includes(q))).map(render).join('')||'<p class="muted">Nothing matches that yet.</p>';fx()};
box.addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;cur=b.dataset.t;box.querySelectorAll('.fchip').forEach(c=>c.classList.toggle('on',c===b));draw()});
if(search)search.addEventListener('input',draw);
}

const app=document.getElementById('app');
const peek=document.getElementById('peek');

const P={
async index(){
const news=await load('content/news.json',{items:[]}),posts=await load('content/posts.json',{posts:[]});
const items=news.items,lead=items[0];
const doors=[['owners','Who owns who','Find the company behind your brand'],['reviews','Reviews','Betting slips, real tests'],['slots','Slot index','How the big games work'],['blog','Blog','Explainers, every day']];
app.innerHTML=`<section class="hero"><div class="wrap"><div class="hcopy"><span class="sticker s1">Updated ${esc(fmt(news.updated||'2026-12-13'))}</span><h1><span class="o">Inside</span> the UK <span class="g">casino game</span></h1><p class="lead">Who owns which brand, what the new rules mean for you, how the big slots really work, and reviews built on real withdrawals. No fluff, no fake scores.</p><div class="btns"><a class="btn grad mag" href="news.html">Read the news</a><a class="btn line mag" href="owners.html">Who owns who</a></div></div><div class="hplay"><span class="scrawl">Go on, give it a spin<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M4 10c30 4 60 14 86 38" fill="none" stroke="#ff308a" stroke-width="4" stroke-linecap="round"/><path d="M78 46l14 4-3-14" fill="none" stroke="#ff308a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div class="machine" id="machine"><div class="marquee"><span>INSIDER SPIN</span><span class="lights"><i></i><i></i><i></i><i></i><i></i></span></div><div class="window">${[0,1,2].map(i=>`<div class="reel"><div class="strip" id="r${i}">${strip(['seven','cherry','bell'])}</div></div>`).join('')}<span class="payline"></span></div><button class="btn grad spin" id="spin">Pull the lever</button><div class="msg" id="msg" aria-live="polite">Nothing to win here. It is just for fun.</div></div></div></div><div class="facts-strip"><div class="wrap"><span><b>${GROUPS.length}</b> groups tracked</span><span><b>${BRANDS.length}</b> brands profiled</span><span><b>40%</b> online casino duty since April</span><span><b>10x</b> max bonus wagering</span><span><b>£2</b> slot stake cap if you are under 25</span></div></div></section>
${items.length?`<div class="ticker"><div class="tick">${[...items.slice(0,8),...items.slice(0,8)].map(n=>`<a href="news.html">${esc(n.title)}</a><i>✦</i>`).join('')}</div></div>`:''}
${lead?`<section class="band"><div class="wrap"><div class="shead"><h2>Today on the <span class="o">wire</span></h2><a class="lnk" href="news.html">All news</a></div><div class="front"><a class="leadstory" href="${esc(lead.url)}" target="_blank" rel="noopener"><span class="tag">${esc(lead.tag)}</span><span class="when">${esc(lead.label||fmt(lead.date))}</span><h3>${esc(lead.title)}</h3>${lead.summary?`<p>${esc(lead.summary)}</p>`:''}<span class="via">via ${esc(lead.source)}</span></a><div class="rows">${items.slice(1,5).map(newsRow).join('')}</div></div></div></section>`:''}
<section class="band alt"><div class="wrap"><div class="shead"><h2>Fresh on the <span class="o">blog</span></h2><a class="lnk" href="blog.html">All posts</a></div></div><div class="zines">${posts.posts.slice(0,6).map(zine).join('')}</div></section>
<section class="band"><div class="wrap"><div class="doors">${doors.map(d=>`<a class="door" href="${href(d[0])}"><span>${d[1]}</span><small>${d[2]}</small></a>`).join('')}</div></div></section>
<section class="stopfun"><div class="wrap"><h2>If it stops being fun, <span class="g">stop.</span></h2><p>Free, confidential help, 24 hours a day.</p><span class="phone">0808 8020 133</span><div class="btns"><a class="btn line mag" href="safer.html">Safer gambling tools</a></div></div></section>`;
wireSpin();
},
async news(){
const news=await load('content/news.json',{items:[]});
const tags=['All',...new Set(news.items.map(n=>n.tag))];
app.innerHTML=head('The','wire',`Regulation, tax, takeovers and launches from the British market. Updated every morning, last on ${esc(fmt(news.updated||'2026-12-13'))}.`)+`<section class="band"><div class="wrap">${chips('nf',tags)}<div class="rows" id="nl">${news.items.map(newsRow).join('')}</div></div></section>`;
filterWire('nf','nl',news.items,newsRow,(x,t)=>x.tag===t);
},
async blog(){
const posts=(await load('content/posts.json',{posts:[]})).posts;
const tags=['All',...new Set(posts.map(p=>p.tag))];
const card=(p,i)=>`<a class="pcard" href="post.html#${esc(p.slug)}"><span class="tag">${esc(p.tag)}</span><span class="when">${esc(fmt(p.date))}</span><h3>${esc(p.title)}</h3><p class="muted">${esc(p.excerpt)}</p><span class="go">Read it</span></a>`;
app.innerHTML=head('The','blog','Plain English explainers on the rules, the maths and the industry. A new post lands most mornings.')+`<section class="band"><div class="wrap"><input class="search" id="bs" type="search" placeholder="Search posts" aria-label="Search posts">${chips('bf2',tags)}<div class="pgrid" id="bl">${posts.map(card).join('')}</div></div></section>`;
filterWire('bf2','bl',posts,card,(x,t)=>x.tag===t,'bs','title');
},
async post(){
const posts=(await load('content/posts.json',{posts:[]})).posts;
const show=()=>{
const slug=location.hash.slice(1);const p=posts.find(x=>x.slug===slug)||posts[0];
if(!p){app.innerHTML='<article class="post"><h1>Post not found</h1><p><a href="blog.html">Back to the blog</a></p></article>';return}
document.title=p.title+' | GamePlay Insider';
const more=posts.filter(x=>x.slug!==p.slug).slice(0,3);
app.innerHTML=`<article class="post"><div class="crumb"><a href="blog.html">Blog</a> / ${esc(p.tag)}</div><h1>${esc(p.title)}</h1><div class="byline">${esc(fmt(p.date))}</div><p class="intro">${esc(p.excerpt)}</p><div class="body">${p.body}</div>${p.sources&&p.sources.length?`<div class="srcs"><b>Sources</b>${p.sources.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join('')}</div>`:''}<div class="rg">18+. Gambling should be fun. If it is not, call the National Gambling Helpline free on 0808 8020 133.</div></article><section class="readmore"><div class="wrap"><h2>Keep <span class="o">reading</span></h2><div class="pgrid">${more.map(x=>`<a class="pcard" href="post.html#${esc(x.slug)}"><span class="tag">${esc(x.tag)}</span><h3>${esc(x.title)}</h3><p class="muted">${esc(x.excerpt)}</p></a>`).join('')}</div></div></section>`;
window.scrollTo(0,0);
};
addEventListener('hashchange',show);show();
},
owners(){
const sorted=[...BRANDS].sort((a,b)=>a.n.localeCompare(b.n,'en',{sensitivity:'base'}));
app.innerHTML=head('Who owns','who','Pick any brand to see the company behind it, its sister brands and what that company has been up to.')+`<section class="band"><div class="wrap lookup"><div><div class="ltitle">Pick a brand</div><div class="bgrid" id="bgrid">${sorted.map(b=>`<button class="bbtn" data-id="${b.id}">${mono(b)}${b.n}</button>`).join('')}</div></div><aside class="panel" id="panel" aria-live="polite"></aside></div></section><section class="band alt"><div class="wrap"><h2>All owners <span class="o">at a glance</span></h2><div class="glance">${GROUPS.map(g=>`<div class="gl"><span class="dot" style="background:${COL[g.id]}"></span><b>${g.n}</b><span class="muted">${BRANDS.filter(b=>b.g===g.id).map(b=>b.n).join(', ')}</span></div>`).join('')}</div></div></section>`;
const panel=document.getElementById('panel');
const show=id=>{
const b=BRANDS.find(x=>x.id===id);
document.querySelectorAll('.bbtn').forEach(x=>x.classList.toggle('on',x.dataset.id===id));
if(!b){panel.innerHTML=`<div class="pempty"><span class="o big2">?</span><p>Choose a brand on the left to see who really owns it.</p></div>`;return}
const g=grp(b.g),sis=BRANDS.filter(x=>x.g===g.id&&x.id!==b.id);
panel.innerHTML=`<div class="ptop" style="border-color:${COL[g.id]}"><span class="lbl">${esc(b.n)} is owned by</span><h3>${g.n}</h3><span class="muted sm">${g.hq}</span></div><p>${g.blurb}</p>${sis.length?`<div class="lbl">Sister brands</div><div class="sis">${sis.map(s=>`<button class="bchip" data-id="${s.id}">${mono(s)}${s.n}</button>`).join('')}</div>`:`<p class="muted sm">${b.n} is the only UK brand in this group.</p>`}<div class="lbl">Latest moves</div><ul class="ticks">${g.facts.map(f=>`<li>${f[0]} <a class="lnk" href="${f[1]}" target="_blank" rel="noopener">${domain(f[1])}</a></li>`).join('')}</ul>`;
};
document.getElementById('bgrid').addEventListener('click',e=>{const t=e.target.closest('.bbtn');if(t){history.replaceState(null,'','#'+t.dataset.id);show(t.dataset.id);if(innerWidth<900)panel.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}});
panel.addEventListener('click',e=>{const t=e.target.closest('.bchip');if(t){history.replaceState(null,'','#'+t.dataset.id);show(t.dataset.id)}});
show(location.hash.slice(1));
},
reviews(){
const types=['All','Sports','Casino','Bingo','Poker','Exchange'];
app.innerHTML=head('The','reviews','We open real accounts, time real withdrawals and test support ourselves. A score only goes up once every test on the slip is ticked.')+`<section class="band alt"><div class="wrap split"><div><h2>How we <span class="o">score</span></h2><p class="muted">Same checklist for every brand. Getting paid fast counts most.</p></div><div class="bars" id="bars">${WEIGHTS.map(w=>`<div class="bar"><span>${w[0]}</span><div><span data-w="${w[1]*4}"></span></div><b>${w[1]}%</b></div>`).join('')}</div></div></section><section class="band"><div class="wrap"><div class="howto"><b>How to read a slip.</b> Each slip is one brand\u2019s review. We tick a test when we have done it with a real account. When all ${TESTS.length} are ticked, the score goes on the slip. Until then it stays marked in progress, so you never see a score we have not earned.</div><input class="search" id="rs" type="search" placeholder="Search brands" aria-label="Search brands">${chips('rf',types)}<div class="slips" id="rl">${BRANDS.map(slip).join('')}</div></div></section>`;
filterWire('rf','rl',BRANDS,slip,(x,t)=>x.t.includes(t),'rs');
requestAnimationFrame(()=>document.querySelectorAll('[data-w]').forEach(s=>s.style.width=s.dataset.w+'%'));
},
slots(){
const ps=['All',...new Set(GAMES.map(g=>g.p))];
app.innerHTML=head('The slot','index','What makes each game tick. RTP can differ from site to site, so always check the info screen inside the game.')+`<section class="band"><div class="wrap"><div class="callout"><b>UK stake limits.</b> Online slots are capped at £5 a spin, or £2 a spin if you are 18 to 24.</div>${chips('gf',ps)}<p class="muted hint">Hover a game to peek at it.</p><div class="sindex" id="gl">${GAMES.map(slotRow).join('')}</div></div></section>`;
filterWire('gf','gl',GAMES,slotRow,(x,t)=>x.p===t);
},
safer(){
const help=[['National Gambling Helpline','Free, confidential advice 24 hours a day from GamCare.','0808 8020 133','https://www.gamcare.org.uk'],['GAMSTOP','Block yourself from every UK licensed gambling site for 6 months, 1 year or 5 years.','gamstop.co.uk','https://www.gamstop.co.uk'],['BeGambleAware','Tools, information and a confidential self assessment.','begambleaware.org','https://www.begambleaware.org'],['Gamblers Anonymous','Local and online meetings with people who understand.','gamblersanonymous.org.uk','https://www.gamblersanonymous.org.uk']];
const tips=['Decide your budget before you start, and treat it as the cost of a night out.','Set deposit limits, time reminders and reality checks in your account.','Never chase losses, and never gamble to pay bills or debts.','Take breaks. Every licensed site lets you take a time out.','Online slots are capped at £2 a spin if you are 18 to 24, and £5 a spin if you are 25 or over.'];
app.innerHTML=head('Play','safe','Gambling is for adults aged 18 and over. If it stops being fun, help is free and confidential.')+`<section class="band"><div class="wrap helpgrid">${help.map(h=>`<a class="help" href="${h[3]}" target="_blank" rel="noopener"><h3>${h[0]}</h3><p class="muted">${h[1]}</p><span class="phone sm">${h[2]}</span></a>`).join('')}</div></section><section class="band alt"><div class="wrap"><h2>Habits that <span class="o">help</span></h2><ul class="ticks">${tips.map(t=>`<li>${t}</li>`).join('')}</ul></div></section>`;
},
about(){
app.innerHTML=`<article class="post"><h1>About GamePlay Insider</h1><div class="body"><p>GamePlay Insider covers the gambling market in Great Britain: the news, the companies behind the brands, how games work and how operators treat their customers.</p><h2>How we make money</h2><p>Some links on this site are affiliate links. If you open an account through one, the operator may pay us a commission. You pay nothing extra. We only link to operators licensed by the Gambling Commission.</p><h2>Editorial independence</h2><p>Commission never decides a review score, a news story or which brands we cover. Reviews follow a published checklist, and scores only appear once every test is complete.</p><h2>How our daily updates work</h2><p>Our news page collects headlines from trusted industry and government sources every morning and links to the original story. Some blog posts are drafted with the help of AI from those sources, and every post lists the sources it is based on.</p><h2>Who this site is for</h2><p>Adults aged 18 and over in Great Britain. We do not target anyone outside Great Britain, and we never promote unlicensed operators.</p></div></article>`;
}
};

function fx(){
if(fine&&!reduce){
document.querySelectorAll('.mag').forEach(el=>{
if(el.dataset.w)return;el.dataset.w=1;
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),fs=parseFloat(getComputedStyle(el).fontSize);el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22/fs}em,${(e.clientY-r.top-r.height/2)*.3/fs}em)`});
el.addEventListener('pointerleave',()=>{el.style.transform=''});
});
}
if(fine){
document.querySelectorAll('[data-peek]').forEach(el=>{
if(el.dataset.w)return;el.dataset.w=1;
el.addEventListener('pointerenter',()=>{const g=GAMES[+el.dataset.peek];peek.innerHTML=`<div class="part" style="background:${g.c}">${SYM[g.s]}</div><b>${g.n}</b><span>${g.f}</span>`;peek.classList.add('on')});
el.addEventListener('pointermove',e=>{const fs=parseFloat(getComputedStyle(peek).fontSize);peek.style.transform=`translate(${(e.clientX+24)/fs}em,${(e.clientY-90)/fs}em) rotate(-3deg)`});
el.addEventListener('pointerleave',()=>peek.classList.remove('on'));
});
}
}

let spinning=false;
function wireSpin(){
const spin=document.getElementById('spin');if(!spin)return;
[0,1,2].forEach(i=>{const el=document.getElementById('r'+i);el.style.transform=`translateY(-${(el.children.length-3)*100/el.children.length}%)`});
spin.addEventListener('click',()=>doSpin(spin));
if(fine&&!reduce){
const hero=document.querySelector('.hero'),m=document.getElementById('machine');
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;m.style.transform=`perspective(60em) rotateY(${x*12}deg) rotateX(${-y*8}deg) rotate(2deg)`});
hero.addEventListener('pointerleave',()=>{m.style.transform=''});
}
}
function doSpin(btn){
if(spinning)return;spinning=true;btn.disabled=true;
const msg=document.getElementById('msg');msg.textContent='Spinning...';
const pick=()=>REEL[Math.floor(Math.random()*REEL.length)];
const res=[0,1,2].map(()=>[pick(),pick(),pick()]);
if(Math.random()<.22){const s=pick();res.forEach(r=>r[1]=s)}
let done=0;
res.forEach((end,i)=>{
const el=document.getElementById('r'+i);
el.style.transition='none';el.style.transform='translateY(0)';el.innerHTML=strip(end);
const n=el.children.length;
requestAnimationFrame(()=>requestAnimationFrame(()=>{
el.style.transition=reduce?'none':`transform ${1.1+i*.45}s cubic-bezier(.15,.7,.2,1)`;
el.style.transform=`translateY(-${(n-3)*100/n}%)`;
const fin=()=>{done++;if(done===3){spinning=false;btn.disabled=false;const mid=res.map(r=>r[1]);msg.textContent=mid.every(s=>s===mid[0])?'Three on the line! Real slots are random every single spin, though.':'No line. Every spin is independent, that is how RNG works.'}};
if(reduce)fin();else el.addEventListener('transitionend',fin,{once:true});
}));
});
}

Promise.resolve((P[page]||P.index)()).then(fx);
}
