"use strict";
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const web = value => {
  try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? escapeHTML(url.href) : ""; } catch { return ""; }
};
const caseURL = p => "case-study.html?id=" + encodeURIComponent(p.id);
const repoURL = p => web(profile.github + "/" + p.repo);
const sourceURL = p => repoURL(p) + "/blob/" + p.rev + "/" + p.file;
const link = (url,label,cls="") => url ? '<a class="'+cls+'" href="'+url+'">'+escapeHTML(label)+'</a>' : "";
const tags = p => p.stack.map(s=>'<span>'+escapeHTML(s)+'</span>').join("");
for (const el of document.querySelectorAll("[data-link]")) {
  const key = el.dataset.link;
  const url = key === "email" ? (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email) ? "mailto:"+profile.email : "") : web(profile[key]);
  if (url) el.href=url; else el.hidden=true;
}
const theme = $("#theme");
function setTheme(light) {
  document.documentElement.classList.toggle("light",light);
  theme.textContent=light ? "☾" : "☼";
  theme.setAttribute("aria-label",light ? "Use dark theme" : "Use light theme");
}
try {setTheme(localStorage.getItem("portfolio-theme")==="light");} catch {setTheme(false);}
theme.onclick=()=>{setTheme(!document.documentElement.classList.contains("light"));try{localStorage.setItem("portfolio-theme",document.documentElement.classList.contains("light")?"light":"dark");}catch{}};
const menu=$("#menu");
function toggleMenu(open){menu.setAttribute("aria-expanded",String(open));$("#navigation").classList.toggle("open",open);}
menu.onclick=()=>toggleMenu(menu.getAttribute("aria-expanded")==="false");
$("#navigation").onclick=()=>toggleMenu(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape" && menu.getAttribute("aria-expanded")==="true"){toggleMenu(false);menu.focus();}});
function renderWalkthrough(container) {
  const project = projects.find(item => item.id === walkthrough.project);
  if (!project) return;
  container.innerHTML = `
    <div class="bench-heading"><span>Architecture walkthrough</span>
      ${link(caseURL(project), project.name + " ↗")}
    </div>
    <img class="bench-diagram" alt="" width="480" height="150">
    <div class="bench-controls" role="group" aria-label="Select a pipeline stage">
      ${walkthrough.stages.map(stage => `<button type="button" aria-pressed="false">${escapeHTML(stage.name)}</button>`).join("")}
    </div>
    <div class="bench-detail" aria-live="polite" aria-atomic="true"></div>`;
  const buttons = container.querySelectorAll("button");
  function select(index) {
    const stage = walkthrough.stages[index];
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    container.querySelector("img").src = "assets/img/" + stage.diagram + ".svg";
    container.querySelector(".bench-detail").innerHTML = `<strong>${escapeHTML(stage.heading)}</strong><p>${escapeHTML(stage.detail)}</p>`;
  }
  buttons.forEach((button, index) => button.addEventListener("click", () => select(index)));
  select(0);
}
if ($("#walkthrough")) renderWalkthrough($("#walkthrough"));
function card(p){return '<article class="card '+p.color+'"><a href="'+caseURL(p)+'" aria-label="Case study for '+escapeHTML(p.name)+'"><div class="art"><img alt="" src="assets/img/'+p.art+'.svg"></div></a><div class="card-body"><small>'+escapeHTML(p.category)+'</small><h3>'+link(caseURL(p),p.name)+'</h3><p>'+escapeHTML(p.description)+'</p><div class="tags">'+tags(p)+'</div><div class="card-links">'+link(caseURL(p),"Case study →")+link(sourceURL(p),"Source file ↗")+'</div></div></article>';}
const records = list => list.map(r=>'<li><h4>'+escapeHTML(r.title)+'</h4><p>'+escapeHTML(r.details)+'</p></li>').join("");
if ($("#cards")){
  $("#cards").innerHTML=projects.map(card).join("");
  if (profile.location) $("#location").innerHTML = "<h3>Location</h3><p>" + escapeHTML(profile.location) + "</p>";
  for (const [key, heading] of [["experience", "Experience"], ["education", "Education"], ["certifications", "Course credentials"]]) {
    if (profile[key]?.length) $("#" + key).innerHTML = "<h3>" + heading + "</h3><ul>" + records(profile[key]) + "</ul>";
  }
  $("#skill-list").innerHTML=skills.map(([label,list,id])=>'<div><h3>'+escapeHTML(label)+'</h3><p>'+escapeHTML(list)+'</p>'+link(caseURL({id}),"Project evidence ↗")+'</div>').join("");
  $("#note-list").innerHTML = notes.map(([title, id, summary]) => {
    const project = projects.find(item => item.id === id);
    if (!project) return "";
    return `<li><a class="note-preview" href="notes.html?id=${encodeURIComponent(id)}" aria-labelledby="note-${escapeHTML(id)}">
      <span class="note-topic">${escapeHTML(project.category)}</span>
      <div><h3 id="note-${escapeHTML(id)}">${escapeHTML(title)}</h3>
        <p>${escapeHTML(summary || project.lesson)}</p></div>
      <span class="note-arrow" aria-hidden="true">→</span>
    </a></li>`;
  }).join("");
  if(profile.resume.enabled) (async()=>{try{const r=await fetch(profile.resume.path);if(!r.ok)return; const blob=await r.blob(); if(await blob.slice(0,5).text()==="%PDF-"){const a=document.createElement("a");a.className="outline";a.href=profile.resume.path;a.download="";a.textContent="Download Resume ↓";$(".resume-slot").append(a);} }catch{}})();
}
if($("#reader")){
 const note=location.pathname.endsWith("notes.html"), id=new URLSearchParams(location.search).get("id"), p=projects.find(p=>p.id===id);
 const back=link("./#"+(note?"notes":"projects"),"← "+(note?"Engineering notes":"Featured projects"),"back");
 const title=note?notes.find(n=>n[1]===id)?.[0]:p?.name;
 if (!p || !title) {
   const entries = note
     ? notes.map(([label, id]) => link("notes.html?id=" + encodeURIComponent(id), label, "note"))
     : projects.map(project => link(caseURL(project), project.name, "note"));
   $("#reader").innerHTML = back + "<h1>" + (note ? "Engineering notes" : "Engineering case studies") + "</h1>" + entries.join("");
 }
 else {
 document.title=title+" | Sheshpal Singh";
 const canonical=document.querySelector('[rel="canonical"]'); canonical.href+="?id="+encodeURIComponent(id);
 document.querySelector('[property="og:url"]').content=canonical.href;
 document.querySelector('[property="og:title"]').content=document.title;
 const sections = [
   ["requirements", "Requirements", p.problem],
   ["decisions", "Technical decisions", p.decisions],
   ["implementation", "Implementation", p.implementation],
   ["evaluation", "Testing & evaluation", p.testing],
   ["security", "Security considerations", p.security],
   ["reliability", "Reliability & trade-offs", p.reliability],
   ["deployment", "Deployment", p.deployment],
   ["lessons", "Lessons learned", p.lesson]
 ];
 if (p.verifiedResults) sections.push(["results", "Verified results", p.verifiedResults]);
 const links = link(sourceURL(p), "Inspect implementation ↗", "primary") +
   link(repoURL(p), "Repository ↗", "outline") +
   link(web(p.liveDemoUrl), "Live demo ↗", "outline") +
   link(web(p.demoVideoUrl), "Demo video ↗", "outline");
 const reader = $("#reader");
 const intro = back + `<div class="eyebrow">${escapeHTML(p.category)}</div>
   <h1>${escapeHTML(title)}</h1><p class="lead">${escapeHTML(note ? p.lesson : p.description)}</p>`;
 if (note) {
   const checks = notePrompts[p.id] || [];
   const exercise = checks.length ? `<h2>Try it in the project</h2>
     <ol class="note-exercise">${checks.map(check => `<li>${escapeHTML(check)}</li>`).join("")}</ol>` : "";
   reader.innerHTML = intro + `<h2>How the implementation works</h2><p>${escapeHTML(p.decisions)}</p>` + exercise +
     link(caseURL(p), "Read the full case study →", "note") + `<div class="actions">${links}</div>`;
 } else {
   reader.classList.add("case-reader");
   const contents = [["architecture", "Architecture & data flow"], ...sections];
   reader.innerHTML = `${intro}<div class="tags">${tags(p)}</div><p class="status">Project status · Public implementation</p>
     <div class="actions">${links}</div>
     <div class="study-layout">
       <aside class="study-index" aria-label="Sections in this case study"><strong>In this study</strong>
         ${contents.map(([id, label]) => link("#" + id, label)).join("")}
       </aside>
       <div class="study-body">
         <section id="architecture"><h2>Architecture &amp; data flow</h2>
           <ol class="flow">${p.flow.map(step => `<li>${escapeHTML(step)}</li>`).join("")}</ol>
         </section>
         ${sections.map(([id,label,copy]) => `<section id="${id}"><h2>${escapeHTML(label)}</h2><p>${escapeHTML(copy)}</p></section>`).join("")}
       </div>
     </div>`;
   if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
 }
 }
}
