{
const put=(id,f)=>{const el=document.getElementById(id);if(el)el.innerHTML=f()};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const me=s=>esc(s).replace("Tsou, C.-T.","<b>Tsou, C.-T.</b>");
const plist=list=>list.map(p=>`<li><span class="yr">${p.y||"—"}</span><div><div class="t">${(p.d||p.u)?`<a href="${p.d?"https://doi.org/"+esc(p.d):esc(p.u)}">${esc(p.t)}</a>`:p.tz?`<span class="zh">${esc(p.tz)}</span><span class="en">${esc(p.t)}</span>`:esc(p.t)}</div><div class="a">${me(p.a)}${p.j?` · <span class="j">${esc(p.j)}</span>`:""}</div></div>${p.i?`<span class="idx ${p.i==="SSCI"?"ssci":""}">${p.i}</span>`:"<span></span>"}</li>`).join("");
put("pubs",()=>plist(pubs));
put("confs",()=>plist(confs));
put("wps",()=>wps.map(p=>`<li><div><div class="t">${p.tz?`<span class="zh">${esc(p.tz)}</span><span class="en">${esc(p.t)}</span>`:esc(p.t)}</div><div class="a">${me(p.a)}</div>${p.sz?`<div class="st"><span class="zh">修改後再審（R&amp;R）：${esc(p.sz)}</span><span class="en">Revise &amp; resubmit, <i>${esc(p.se)}</i></span></div>`:""}</div></li>`).join(""));
const route=r=>r.map(x=>{const lg=x.lg!==undefined;const body=`${x.w?`<span class="when">${x.w}</span>`:""}<h3><span class="zh">${esc(x.zh)}</span><span class="en">${esc(x.en)}</span></h3><div class="org">${esc(x.o)}</div>${x.dz?`<p class="d"><span class="zh">${esc(x.dz)}</span><span class="en">${esc(x.de)}</span></p>`:""}`;return `<li class="${x.now?"now":""}${lg?" haslg":""}">${lg?`<span class="lg">${x.lg?`<img src="img/logo-${x.lg}.png" alt="${esc(x.o)}" loading="lazy">`:""}</span><div>${body}</div>`:body}</li>`}).join("");
put("grantList",()=>grants.map(g=>`<li><span class="yr gy">${esc(g.p)}</span><div><div class="t"><span class="zh">${esc(g.zh)}</span><span class="en">${esc(g.en)}</span></div><div class="a"><span class="zh">國科會專題研究計畫・主持人</span><span class="en">National Science and Technology Council (NSTC) · Principal Investigator</span> · ${esc(g.n)}</div></div><span class="idx ssci">PI</span></li>`).join(""));
put("cohorts",()=>cohorts.map(c=>`<div class="cohort"><h3><span class="zh">${esc(c.zh)}</span><span class="en">${esc(c.en)}</span></h3><dl>${c.g.map(g=>`<div><dt><span class="zh">${esc(g.zh)}</span><span class="en">${esc(g.en)}</span></dt><dd>${g.n.map(n=>`<span class="n"><span class="zh">${esc(n)}</span><span class="en">${esc(enName[n]||n)}</span>${ra[n]?`<small class="ra"><span class="zh">${esc(ra[n][0])}</span><span class="en">${esc(ra[n][1])}</span></small>`:""}</span>`).join("")}</dd></div>`).join("")}</dl></div>`).join(""));
put("acad",()=>route(acad));
put("ind",()=>route(ind));
put("edu",()=>route(edu));
put("teach",()=>route(teach));
put("awards",()=>route(awards));
put("certs",()=>certs.map(c=>`<li><span class="zh">${esc(c[1])}</span><span class="en">${esc(c[0])}</span></li>`).join(""));

const cats_of=n=>[].concat(n.ce).map((e,i)=>[e,[].concat(n.cz)[i]]);
const nitem=n=>`<li class="${n.l||""}" data-c="${esc([].concat(n.ce).join("|"))}"><span class="nd">${esc(n.d)}</span><div>${cats_of(n).map(([e,z])=>`<span class="nc"><span class="zh">${esc(z)}</span><span class="en">${esc(e)}</span></span>`).join(" ")}<div class="nt">${n.u?`<a href="${esc(n.u)}">`:""}<span class="zh">${esc(n.tz)}</span><span class="en">${esc(n.te)}</span>${n.u?"</a>":""}</div>${(n.bz||n.be)?`<p class="nb"><span class="zh">${esc(n.bz)}</span><span class="en">${esc(n.be)}</span></p>`:""}</div></li>`;
put("latestNews",()=>[...news.filter(n=>n.l!=="en").slice(0,3).map(n=>({...n,l:"zh"})),...news.filter(n=>n.l!=="zh").slice(0,3).map(n=>({...n,l:"en"}))].map(nitem).join(""));
put("newsList",()=>news.map(nitem).join(""));
const fl=document.getElementById("filters");
if(fl){const cats=[...new Map(news.flatMap(cats_of)).entries()];fl.innerHTML=`<button type="button" data-f="" aria-pressed="true"><span class="zh">全部</span><span class="en">All</span></button>`+cats.map(([e,z])=>`<button type="button" data-f="${esc(e)}" aria-pressed="false"><span class="zh">${esc(z)}</span><span class="en">${esc(e)}</span></button>`).join("");
fl.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const f=b.dataset.f;fl.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));document.querySelectorAll("#newsList li").forEach(li=>{li.hidden=!!f&&!li.dataset.c.split("|").includes(f)})})}
const page=document.body.dataset.page;document.querySelectorAll("nav .links a").forEach(a=>{if(a.dataset.p===page)a.classList.add("on")});
const root=document.documentElement,btn=document.getElementById("langBtn");
const setLang=l=>{root.dataset.lang=l;root.lang=l==="zh"?"zh-Hant":"en";btn.textContent=l==="zh"?"EN":"中文";try{localStorage.setItem("lang",l)}catch(e){}};
let saved="zh";try{saved=localStorage.getItem("lang")||"zh"}catch(e){}
setLang(saved);
btn.addEventListener("click",()=>setLang(root.dataset.lang==="zh"?"en":"zh"));
}
