const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const iconMap = {pdf:"▤",app:"▦",video:"▶",audio:"♫",solution:"⌘",tip:"✦"};
const allItems = [
  ...ICT_RESOURCES.pdfs.map(x=>({...x,type:"pdf"})),
  ...ICT_RESOURCES.apps.map(x=>({...x,type:"app"})),
  ...ICT_RESOURCES.videos.map(x=>({...x,type:"video"})),
  ...ICT_RESOURCES.audio.map(x=>({...x,type:"audio"})),
  ...ICT_RESOURCES.solutions.map(x=>({...x,type:"solution"})),
  ...ICT_RESOURCES.tips.map(x=>({...x,type:"tip"}))
];
let activeFilter = "all";
function safeUrl(url){return url && url !== "#" ? url : "";}
function renderSearch(){
  const q = ($("#resourceSearch").value || "").trim().toLowerCase();
  const found = allItems.filter(x=>(activeFilter==="all"||x.type===activeFilter) && [x.title,x.description,x.category,x.steps].join(" ").toLowerCase().includes(q));
  $("#resourceGrid").innerHTML = found.slice(0,12).map(x=>`
    <article class="resource-card">
      <div class="resource-top"><span class="resource-icon ${colorClass(x.type)}">${iconMap[x.type]}</span><span class="tag">${label(x.type)}</span></div>
      <h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.description||"")}</p>
      <div class="resource-meta"><span>${escapeHtml(x.category||"ICT Resource")}</span>${actionFor(x)}</div>
    </article>`).join("");
  $("#emptyState").hidden = found.length>0;
}
function colorClass(type){return ({pdf:"icon-blue",app:"icon-purple",video:"icon-orange",audio:"icon-green",solution:"icon-cyan",tip:"icon-yellow"})[type]||"icon-blue";}
function label(type){return ({pdf:"PDF RESOURCE",app:"APPLICATION",video:"VIDEO",audio:"AUDIO",solution:"IT SOLUTION",tip:"ICT TIP"})[type]||type;}
function actionFor(x){const url=safeUrl(x.url);return url?`<a class="text-link" href="${escapeAttr(url)}" target="_blank" rel="noopener">Open resource ↗</a>`:`<span class="text-link">Add resource link</span>`;}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s=""){return escapeHtml(s);}
function renderLists(){
  $("#pdfList").innerHTML = ICT_RESOURCES.pdfs.map(x=>listCard(x,"pdf")).join("");
  $("#appList").innerHTML = ICT_RESOURCES.apps.map(x=>listCard(x,"app")).join("");
  $("#videoList").innerHTML = ICT_RESOURCES.videos.map(x=>`<article class="media-card"><div class="video-placeholder">${x.embed?`<iframe src="${escapeAttr(x.embed)}" title="${escapeAttr(x.title)}" loading="lazy" allowfullscreen style="width:100%;height:100%;border:0;position:absolute;inset:0"></iframe>`:"▶"}<span>${escapeHtml(x.category||"ICT VIDEO")}</span></div><div class="media-copy"><h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.description||"")}</p></div></article>`).join("");
  $("#audioList").innerHTML = ICT_RESOURCES.audio.map(x=>`<div class="audio-item"><span class="audio-symbol">♫</span><div class="audio-copy"><strong>${escapeHtml(x.title)}</strong><small>${escapeHtml(x.category||"Audio resource")} · ${escapeHtml(x.description||"")}</small></div>${safeUrl(x.url)?`<audio controls preload="none" src="${escapeAttr(x.url)}">Your browser does not support audio playback.</audio>`:`<small class="text-link">Add audio URL in resources.js</small>`}</div>`).join("");
  $("#solutionList").innerHTML = ICT_RESOURCES.solutions.map((x,i)=>`<article class="solution-card"><div class="solution-icon">⌘</div><h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.description||"")}</p><details><summary>View troubleshooting steps</summary><p>${escapeHtml(x.steps||"Add troubleshooting steps in resources.js.")}</p></details></article>`).join("");
  $("#tipsList").innerHTML = ICT_RESOURCES.tips.map((x,i)=>`<article class="tip-card"><span class="tip-number">${String(i+1).padStart(2,"0")}</span><div><h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.description||"")}</p></div></article>`).join("");
}
function listCard(x,type){return `<article class="list-card"><span class="resource-icon ${colorClass(type)}">${iconMap[type]}</span><div class="list-copy"><h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.description||"")} · ${escapeHtml(x.category||"")}</p></div>${safeUrl(x.url)?`<a class="text-link" href="${escapeAttr(x.url)}" target="_blank" rel="noopener">Open ↗</a>`:`<span class="text-link">Add link</span>`}</article>`;}
$("#resourceSearch").addEventListener("input",renderSearch);
$("#filterRow").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;$$(".filter-chip").forEach(x=>x.classList.toggle("selected",x===b));renderSearch();});
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");const isDark=document.body.classList.contains("dark");$("#themeToggle").textContent=isDark?"☀":"☾";$("#themeToggle").setAttribute("aria-label",isDark?"Switch to light theme":"Switch to dark theme");});
$("#menuToggle").addEventListener("click",()=>{const open=$("#mainNav").classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));});
$$(".nav-link").forEach(a=>a.addEventListener("click",()=>{$$(".nav-link").forEach(x=>x.classList.toggle("active",x===a));$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}));
$("#year").textContent=new Date().getFullYear();
renderLists();renderSearch();
