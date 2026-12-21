
const NAV = [
  ["Home","index.html"],["About","about.html"],["Projects","projects.html"],
  ["Research","research.html"],["Experience","experience.html"],["Skills","skills.html"],
  ["CV & Contact","contact.html"]
];
function header(active=""){
  const links=NAV.map(([label,url])=>`<a class="${active===label?"active":""}" href="${url}">${label}</a>`).join("");
  return `<header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="index.html">DALILA<span>.</span></a>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">Menu</button>
    <nav class="nav-links">${links}</nav>
  </div></header>`;
}
function footer(){
 return `<footer class="site-footer"><div class="container footer-inner">
 <span>© <span id="year"></span> · Geospatial Analyst</span>
 <span>GIS · Remote Sensing · Spatial Analysis</span>
 </div></footer>`;
}
function layout(active,content){
 document.getElementById("app").innerHTML=header(active)+content+footer();
 document.getElementById("year").textContent=new Date().getFullYear();
 // Render project cards and case-study details after the shared layout is mounted.
 if (window.PORTFOLIO_PROJECTS) {
   const professional=document.getElementById("professional-grid");
   const academic=document.getElementById("academic-grid");
   const featured=document.getElementById("featured-projects");
   if(professional) professional.innerHTML=window.PORTFOLIO_PROJECTS.filter(p=>p.category==="Professional Project").map(projectCard).join("");
   if(academic) academic.innerHTML=window.PORTFOLIO_PROJECTS.filter(p=>p.category==="Academic Project").map(projectCard).join("");
   if(featured) featured.innerHTML=window.PORTFOLIO_PROJECTS.filter(p=>p.category==="Professional Project").slice(0,6).map(projectCard).join("");
   const detail=document.getElementById("project-detail");
   if(detail) renderProjectDetail(detail);
 }
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav-links");
 toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open?"true":"false")});
}
function imageOrPlaceholder(path,label,cls=""){
 return `<div class="${cls}">${path?`<img src="${path}" alt="${label}" onerror="this.remove()">`:""}<div class="visual-placeholder"><div class="visual-label">${label}</div></div></div>`;
}

function projectCard(p) {
  const images = p.images || (p.image ? [p.image] : []);
  const thumbnail = images[0];

  return `
    <article class="project-card">
      <a href="project.html?id=${encodeURIComponent(p.id)}">
        <div class="card-image">
          ${
            thumbnail
              ? `<img
                  src="${thumbnail}"
                  alt="${p.title}"
                  onload="this.nextElementSibling.style.display='none'"
                  onerror="this.style.display='none'"
                >`
              : ""
          }

          <div class="visual-placeholder">
            <div class="visual-label">${p.category}</div>
          </div>
        </div>

        <div class="card-body">
          <div class="card-meta">${p.category}</div>
          <h3>${p.title}</h3>
          <p>${p.short}</p>
          <span class="text-link">View project →</span>
        </div>
      </a>
    </article>
  `;
}

function list(items){return `<ul>${(items||[]).map(x=>`<li>${x}</li>`).join("")}</ul>`;}

function renderProjectDetail(root){
  const id = new URLSearchParams(window.location.search).get("id");
  const p = (window.PORTFOLIO_PROJECTS || []).find(x => x.id === id);

  if(!p){
    root.innerHTML = `
      <section class="section">
        <div class="container empty-state">
          Project not found.
          <a class="text-link" href="projects.html">Return to Projects →</a>
        </div>
      </section>`;
    return;
  }

  const arr = (title, items) =>
    `<h2>${title}</h2>${list(items)}`;

  const images = p.images || (p.image ? [p.image] : []);

  const gallery = images.slice(0, 2).map((src, i) => `
    <figure class="detail-gallery-item">
      <img src="${src}"
           alt="${p.title} - Image ${i + 1}"
           onerror="this.closest('figure').style.display='none'">
    </figure>
  `).join("");

  root.innerHTML = `
    <section class="project-detail-hero">
      <div class="container">
        <div class="eyebrow">${p.category}</div>
        <h1>${p.title}</h1>
        <p class="lead">${p.short}</p>

        <div class="pill-row">
          <span class="pill">${p.location}</span>
          <span class="pill">${p.year}</span>
        </div>

        <div class="detail-gallery">
          ${gallery}
        </div>

        <div class="detail-layout">
          <article class="detail-main">
            <h2>Project Overview</h2>
            <p>${p.overview}</p>

            ${arr("Scope", p.scope)}
            ${arr("Data", p.data)}
            ${arr("Methodology", p.method)}
            ${arr("Tools & Technologies", p.tools)}
            ${arr("Outputs", p.outputs)}

            ${p.note
              ? `<div class="notice"><b>Note:</b> ${p.note}</div>`
              : ""
            }

            <p>
              <a class="text-link" href="projects.html">
                ← Back to all projects
              </a>
            </p>
          </article>

          <aside class="detail-side">
            <div class="side-label">Project information</div>
            <h3>${p.title}</h3>
            <p>${p.category}</p>
            <p><b>Location</b><br>${p.location}</p>
            <p><b>Period</b><br>${p.year}</p>
          </aside>
        </div>
      </div>
    </section>
  `;
}
