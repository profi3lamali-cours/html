function renderProjects(){
  const root = document.getElementById('projectsRoot');
  if(!root) return;
  const groups = Array.from(new Set(PROJECTS.map(p => p.group)));

  root.innerHTML = groups.map(group => `
    <div class="reveal in-view" style="margin-bottom:44px;">
      <h2 style="font-size:1.1rem; margin-bottom:18px;">${group}</h2>
      <div class="projects-grid">
        ${PROJECTS.filter(p => p.group === group).map(p => `
          <div class="card project-card">
            <div class="thumb">${p.skills.join(' · ')}</div>
            <div class="body">
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
              ${p.lessonId
                ? `<a class="btn btn-primary btn-sm btn-block" href="lesson.html?id=${p.lessonId}">افتح المشروع</a>`
                : `<button class="btn btn-ghost btn-sm btn-block" disabled>قريبًا</button>`
              }
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderProjects);
