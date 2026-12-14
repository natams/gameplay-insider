import fs from 'node:fs/promises';

const ROOT=new URL('../content/',import.meta.url);
const CLAUDE_KEY=process.env.ANTHROPIC_API_KEY||'';
const GEMINI_KEY=process.env.GEMINI_API_KEY||'';
const KEY=CLAUDE_KEY||GEMINI_KEY;
const GEMINI_MODEL=process.env.GEMINI_MODEL||'gemini-flash-latest';
const MODEL=process.env.CLAUDE_MODEL||'claude-sonnet-5-5';
const AUTO_PUBLISH=(process.env.AUTO_PUBLISH||'true').toLowerCase()!=='false';
const MAX_NEWS=80;

const FEEDS=[
{name:'GOV.UK',url:'https://www.gov.uk/search/news-and-communications.atom?keywords=gambling',uk:true},
{name:'SBC News',url:'https://sbcnews.co.uk/feed/'},
{name:'iGaming Business',url:'https://igamingbusiness.com/feed/'},
{name:'Casino.org',url:'https://www.casino.org/news/feed/'},
{name:'European Gaming',url:'https://europeangaming.eu/portal/feed/'}
];

const UK=/\b(UK|U\.K\.|Britain|British|GB|England|English|Scotland|Wales|Gambling Commission|UKGC|GAMSTOP|Westminster|Treasury|Entain|Flutter|Evoke|William Hill|888|bet365|Betfred|Ladbrokes|Coral|Paddy Power|Sky Bet|Betfair|Rank Group|Mecca|Grosvenor|Unibet|32Red|BetMGM|LeoVegas|BetUK|Tombola|Gala|Betting and Gaming Council|BGC)\b/i;

const TAGS=[
['Enforcement',/\b(fine|fined|settlement|penalt|sanction|enforcement|licence review|suspend)/i],
['Tax',/\b(tax|duty|duties|budget|levy)\b/i],
['Takeovers',/\b(acqui|takeover|merger|deal|buy out|sale of)/i],
['Regulation',/\b(Gambling Commission|UKGC|regulat|rule|consultation|licen[cs]e|white paper|law|act)\b/i],
['Bonuses',/\b(bonus|wagering|promotion)/i],
['Market data',/\b(revenue|statistics|figures|data|GGY|results|profit)/i],
['Product',/\b(launch|app|sportsbook|platform|game|slot)/i]
];

const decode=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi,(m,n)=>String.fromCharCode(parseInt(n,16))).replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ');
const strip=s=>decode(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const nodash=s=>s.replace(/\s*[–—]\s*/g,', ').replace(/\s+-\s+/g,', ');
const pick=(x,tag)=>{const m=x.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`,'i'));return m?m[1]:''};
const iso=d=>{const t=new Date(d);return isNaN(t)?null:t.toISOString().slice(0,10)};
const label=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const slugify=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(' ').slice(0,9).join('-');

export function parseFeed(xml,source){
const blocks=xml.split(/<item[\s>]|<entry[\s>]/i).slice(1);
return blocks.map(b=>{
const title=strip(pick(b,'title'));
let link=strip(pick(b,'link'));
if(!link){const m=b.match(/<link[^>]*href="([^"]+)"/i);link=m?m[1]:''}
const date=iso(strip(pick(b,'pubDate')||pick(b,'published')||pick(b,'updated')||pick(b,'dc:date')));
const desc=strip(pick(b,'description')||pick(b,'summary')||pick(b,'content:encoded')).slice(0,900);
return{title,url:link,date,desc,source:source.name,uk:!!source.uk};
}).filter(i=>i.title&&/^https?:\/\//.test(i.url)&&i.date);
}

export function tagFor(t){for(const[n,r]of TAGS)if(r.test(t))return n;return 'Operators'}

async function getText(url){
const r=await fetch(url,{headers:{'user-agent':'GamePlayInsiderBot/1.0 (+https://gameplayinsider.com)'},signal:AbortSignal.timeout(20000)});
if(!r.ok)throw new Error(url+' '+r.status);
return r.text();
}

async function gemini(prompt,max){
const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,{method:'POST',headers:{'x-goog-api-key':GEMINI_KEY,'content-type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{maxOutputTokens:Math.max(8192,max*4),responseMimeType:'application/json'}}),signal:AbortSignal.timeout(120000)});
if(!r.ok)throw new Error('Gemini API '+r.status+' '+(await r.text()).slice(0,300));
const j=await r.json();
return(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');
}

async function claude(prompt,max=3000){
if(!CLAUDE_KEY){const text=await gemini(prompt,max);const st=Math.min(...['[','{'].map(c=>{const i=text.indexOf(c);return i<0?Infinity:i}));return JSON.parse(text.slice(st,Math.max(text.lastIndexOf('}'),text.lastIndexOf(']'))+1))}
const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},body:JSON.stringify({model:MODEL,max_tokens:max,messages:[{role:'user',content:prompt}]}),signal:AbortSignal.timeout(120000)});
if(!r.ok)throw new Error('Claude API '+r.status+' '+(await r.text()).slice(0,300));
const j=await r.json();
const text=j.content.map(c=>c.text||'').join('');
const st=Math.min(...['[','{'].map(c=>{const i=text.indexOf(c);return i<0?Infinity:i}));
return JSON.parse(text.slice(st,Math.max(text.lastIndexOf('}'),text.lastIndexOf(']'))+1));
}

function cleanHtml(h){
return nodash(h).replace(/<(\/?)(\w+)([^>]*)>/g,(m,c,t,a)=>{
t=t.toLowerCase();
if(!['p','h2','ul','ol','li','b','strong','em','a'].includes(t))return '';
if(t==='a'&&!c){const m2=a.match(/href="(https?:\/\/[^"]+)"/);return m2?`<a href="${m2[1]}" target="_blank" rel="noopener">`:'<a>'}
return `<${c}${t}>`;
});
}

async function readJSON(name,fallback){try{const t=await fs.readFile(new URL(name,ROOT),'utf8');return JSON.parse(name.endsWith('.js')?t.slice(t.indexOf('{'),t.lastIndexOf('}')+1):t)}catch{return fallback}}
async function writeJSON(name,data){await fs.mkdir(new URL('./',new URL(name,ROOT)),{recursive:true});const body=JSON.stringify(data,null,1);await fs.writeFile(new URL(name,ROOT),name.endsWith('.js')?`window.${name.startsWith('news')?'NEWS_DATA':'POSTS_DATA'}=${body};\n`:body+'\n')}

async function collect(){
const all=[];
for(const f of FEEDS){
try{const items=parseFeed(await getText(f.url),f);all.push(...items);console.log(f.name,items.length)}
catch(e){console.log('Skipped',f.name,e.message)}
}
const cutoff=Date.now()-1000*60*60*24*10;
const GAMB=/\b(gambl|betting|bet|bookmaker|casino|slot|lotter|wager|igaming|sportsbook|bingo|poker)/i;
return all.filter(i=>{const lead=i.title+' '+i.desc.slice(0,220);if(i.uk)return GAMB.test(lead)&&new Date(i.date).getTime()>cutoff;return UK.test(lead)&&!/\b(Dutch|Netherlands|Brazil|Ontario|Spain|Italy|Germany|Sweden|Denmark|France|US|U\.S\.|America|Australia|India|Philippines|Africa|Kenya|Nigeria)\b/.test(i.title)&&new Date(i.date).getTime()>cutoff});
}

async function summarise(items){
if(!KEY||!items.length)return items.map(()=>'');
const list=items.map((i,n)=>({n,title:i.title,text:i.desc}));
const out=await claude(`You write short news summaries for a UK gambling industry news site.
For each item below, write ONE neutral sentence of at most 30 words, in British English, saying what the story is about.
Use only facts in the item's title and text. Do not add numbers, names or claims that are not there. Do not copy whole sentences from the text, put it in your own words.
Never use dashes of any kind as punctuation. No betting tips, no encouragement to gamble.
Return only JSON: an array of objects {"n": number, "summary": string}.

Items:
${JSON.stringify(list)}`,2500);
return items.map((i,n)=>nodash((out.find(o=>o.n===n)||{}).summary||''));
}

async function writePost(items,posts){
if(!KEY){console.log('No API key');return null}
if(items.length<3){console.log('Only',items.length,'UK stories, need 3');return null}
const recent=posts.slice(0,15).map(p=>p.title);
const src=items.slice(0,12).map(i=>({title:i.title,url:i.url,source:i.source,date:i.date,text:i.desc}));
const p=await claude(`You are the editor of GamePlay Insider, an independent UK gambling news and explainer site for adults in Great Britain.
Write today's blog post: a clear explainer for ordinary readers built around the most important UK story or theme in the sources below.

Rules:
1. Use only facts found in the sources. If a detail is not in the sources, leave it out. Never invent numbers, quotes, names or dates.
2. British English, plain words, short paragraphs, 450 to 700 words.
3. Never use dashes of any kind as punctuation.
4. No betting tips, no odds advice, no encouragement to gamble, no promotion of any operator or offer. Neutral tone.
5. Explain what it means for players where relevant.
6. Do not repeat these recent titles or their topics: ${JSON.stringify(recent)}
7. Body uses only <p>, <h2>, <ul>, <li>, <b> tags. Put 2 or 3 <h2> subheadings.
8. List the sources you actually used, with their exact URLs from the list.

Return only JSON with these keys:
{"title": string (max 70 characters), "tag": one of ["Regulation","Tax","Takeovers","Market data","Operators","Bonuses","Safety","How slots work"], "excerpt": string (one or two sentences, max 200 characters), "body": string (HTML), "sources": [{"title": string, "url": string}]}

Sources:
${JSON.stringify(src)}`,4000);
if(!p||!p.title||!p.body)throw new Error('Post response was missing a title or body');
const okUrls=new Set(src.map(s=>s.url));
const today=new Date().toISOString().slice(0,10);
let slug=slugify(p.title)||'post-'+today;
if(posts.some(x=>x.slug===slug))slug+='-'+today;
return{slug,date:today,tag:p.tag||'Operators',title:nodash(p.title),excerpt:nodash(p.excerpt),body:cleanHtml(p.body),sources:(()=>{let l=(p.sources||[]).filter(s=>s&&okUrls.has(s.url)).map(s=>({title:nodash(s.title||s.url),url:s.url}));if(!l.length)l=src.slice(0,3).map(s=>({title:nodash(s.title),url:s.url}));return l})(),ai:true};
}

async function main(){
const news=await readJSON('news.js',{updated:'',items:[]});
const posts=await readJSON('posts.js',{posts:[]});
const fresh=await collect();
const seen=new Set(news.items.map(i=>i.url));
const titles=new Set(news.items.map(i=>i.title.toLowerCase()));
const add=[];
for(const i of fresh.sort((a,b)=>b.date.localeCompare(a.date))){
if(seen.has(i.url)||titles.has(i.title.toLowerCase()))continue;
seen.add(i.url);titles.add(i.title.toLowerCase());add.push(i);
}
let sums=add.map(()=>'');
try{sums=await summarise(add.slice(0,30))}catch(e){console.log('Summaries skipped:',e.message)}
const newItems=add.map((i,n)=>({date:i.date,label:label(i.date),tag:tagFor(i.title+' '+i.desc),title:nodash(i.title),summary:sums[n]||'',source:i.source,url:i.url}));
const FOREIGN=/\b(Dutch|Netherlands|Brazil|Ontario|Spain|Italy|Germany|Sweden|Denmark|France|US|U\.S\.|America|Australia|India|Philippines|Africa|Kenya|Nigeria)\b/;
const GAMB2=/\b(gambl|betting|bet|bookmaker|casino|slot|lotter|wager|igaming|sportsbook|bingo|poker)/i;
news.items=news.items.filter(i=>i.source==='GOV.UK'?GAMB2.test(i.title+' '+(i.summary||'')):!FOREIGN.test(i.title));
news.items=[...newItems,...news.items].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,MAX_NEWS);
news.updated=new Date().toISOString().slice(0,10);
await writeJSON('news.js',news);
console.log('News added:',newItems.length);
const today=news.updated;
if(posts.posts.some(p=>p.date===today&&p.ai)){console.log('Post already written today');return}
try{
const pool=fresh.length>=3?fresh:[...fresh,...news.items.slice(0,12).map(n=>({title:n.title,url:n.url,source:n.source,date:n.date,desc:n.summary||''}))];
const post=await writePost(pool.sort((a,b)=>b.date.localeCompare(a.date)),posts.posts);
if(!post){console.log('No post written (no API key or not enough news)');return}
if(!post.sources.length)throw new Error('Post had no valid sources, not saved');
if(AUTO_PUBLISH){posts.posts.unshift(post);await writeJSON('posts.js',posts);console.log('Published:',post.title)}
else{await writeJSON('drafts/'+post.slug+'.json',post);console.log('Draft saved:',post.title)}
}catch(e){console.log('Post skipped:',e.message)}
}

if(import.meta.url===`file://${process.argv[1]}`)main();
