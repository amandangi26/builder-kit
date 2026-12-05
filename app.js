const get = id => document.getElementById(id);
const two = index => String(index + 1).padStart(2, '0');
const external = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label} <span class="arrow" aria-hidden="true"></span></a>`;

const themeButtons = [...document.querySelectorAll('[data-mode]')];
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === theme)));
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#12140f' : '#f7f7ef';
}
setTheme(document.documentElement.dataset.theme);
themeButtons.forEach(button => button.addEventListener('click', () => {
  setTheme(button.dataset.mode);
  try { localStorage.setItem('builder-theme', button.dataset.mode); } catch {}
}));

const menu = document.querySelector('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  get('navlinks').classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
get('navlinks').addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const filters = ['All projects','Education','Health','Agriculture','Civic tech','Environment','Developer tools','Public safety'];
get('filters').innerHTML = filters.map((name, index) =>
  `<button type="button" aria-pressed="${index === 0}">${name}</button>`).join('');
function renderProjects(category) {
  const visible = projects.map((project, index) => ({project, index}))
    .filter(({project}) => category === 'All projects' || project[1] === category);
  const pad = value => String(value).padStart(2, '0');
  get('project-count').textContent = category === 'All projects'
    ? `${pad(projects.length)} PROJECTS`
    : `${pad(visible.length)} OF ${pad(projects.length)}`;
  get('project-grid').innerHTML = visible.map(({project: [name, , level, icon, description, stack, label, , , art], index}) => `
    <article class="project-row">
      <span class="project-index mono" aria-hidden="true">${String(index + 1).padStart(3, '0')}</span>
      <span class="project-thumb ${art}" aria-hidden="true"><span class="project-glyph">${icon}</span></span>
      <div class="project-info">
        <div class="project-kicker"><p class="project-label mono">${label}</p><span class="project-level mono">${level}</span></div>
        <h3>${name}</h3>
        <p class="project-desc">${description}</p>
        <div class="project-foot">
          <div class="tags">${stack.split('|').map(tag => `<span>${tag}</span>`).join('')}</div>
          <button class="project-open" type="button" data-project="${index}" aria-label="Explore ${name}">Explore <span class="arrow" aria-hidden="true"></span></button>
        </div>
      </div>
    </article>`).join('');
}
renderProjects('All projects');
get('filters').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  get('filters').querySelectorAll('button').forEach(control => control.setAttribute('aria-pressed', String(control === button)));
  renderProjects(button.textContent);
});

get('problem-list').innerHTML = problems.map(([area, title, description, users, source, href, index], order) =>
  `<article class="problem"><span class="problem-number mono">${two(order)}</span><div><p class="project-label mono">${area}</p><h3>${title}</h3><p>${description}</p><p class="problem-users"><strong>Potential users</strong> · ${users}</p>
  <div class="problem-links">${external(href, source)}<button type="button" class="text-button" data-project="${index}" aria-label="Build this with ${projects[index][0]}">Build this <span class="arrow" aria-hidden="true"></span></button></div></div></article>`
).join('');

const dialog = get('project-dialog');
let opener;
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-project]');
  if (!trigger || dialog.open) return;
  opener = trigger;
  const [name, , level, , description, stack, label, mvp, verify] = projects[Number(trigger.dataset.project)];
  get('dialog-content').innerHTML = `<p class="project-label mono">${label} · ${level}</p><h2 id="dialog-title">${name}</h2><p>${description}</p><h3>First build</h3><p>${mvp}</p><h3>How to validate it</h3><p>${verify}</p><div class="tags">${stack.split('|').map(tag => `<span>${tag}</span>`).join('')}</div><a class="button primary" href="#prompts" id="start-prompt">Open architecture prompt <span class="arrow" aria-hidden="true"></span></a>`;
  get('start-prompt').addEventListener('click', () => {
    activatePrompt(1);
    dialog.close('prompt');
  });
  dialog.showModal();
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'prompt') {
    get('prompt-tab-1').focus({preventScroll:true});
    dialog.returnValue = '';
  } else {
    opener?.focus();
  }
});

get('prompt-tabs').innerHTML = prompts.map(([label], index) =>
  `<button id="prompt-tab-${index}" type="button" role="tab" aria-controls="prompt-panel" data-index="${index}"><span class="mono">${two(index)}</span>${label}</button>`
).join('');
const tabs = [...get('prompt-tabs').children];
let currentPrompt;
function activatePrompt(index) {
  currentPrompt = index;
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  get('prompt-panel').setAttribute('aria-labelledby', tabs[index].id);
  get('prompt-title').textContent = prompts[index][1];
  get('prompt-text').textContent = prompts[index][2];
}
activatePrompt(4);
get('prompt-tabs').addEventListener('click', event => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) activatePrompt(Number(tab.dataset.index));
});
get('prompt-tabs').addEventListener('keydown', event => {
  const next = { ArrowDown: currentPrompt + 1, ArrowRight: currentPrompt + 1, ArrowUp: currentPrompt - 1, ArrowLeft: currentPrompt - 1, Home: 0, End: tabs.length - 1 }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  activatePrompt((next + tabs.length) % tabs.length);
  tabs[currentPrompt].focus();
});
let toastTimer;
get('copy').addEventListener('click', async () => {
  let message = 'Copied to clipboard';
  try {
    await navigator.clipboard.writeText(prompts[currentPrompt][2]);
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(get('prompt-text'));
    selection.removeAllRanges();
    selection.addRange(range);
    if (document.execCommand('copy')) selection.removeAllRanges();
    else message = 'Prompt selected. Press Ctrl+C or ⌘C to copy.';
  }
  get('toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { get('toast').textContent = ''; }, 4000);
});

const brandShapes = {
  firebase: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#ff9100" d="M5 23 8 3l8 14z"/><path fill="#ffcb2b" d="m5 23 15-18 6 18-10 6z"/><path fill="#ef6c00" d="m5 23 19-13 2 13-10 6z"/></svg>',
  maps: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#4285f4" d="M16 2a10 10 0 0 0-10 10c0 6 8 13 10 18 2-5 10-12 10-18A10 10 0 0 0 16 2Z"/><path fill="#34a853" d="M22 4a10 10 0 0 1 4 8c0 6-8 13-10 18-1-3-3-5-5-8Z"/><path fill="#ea4335" d="M9 5a10 10 0 0 0-3 7l6 5 4-5z"/><circle cx="16" cy="12" r="4" fill="white"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.64 1.22 3.28.94.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.77 1.03.77 2.08v3.06c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>'
};
get('tools-grid').innerHTML = tools.map(([type,name,description,label,href,brand,symbol]) => `
  <article class="tool"><div class="tool-icon ${brand}" aria-hidden="true">${brandShapes[brand] ?? symbol}</div><p class="project-label mono">${type}</p><h3>${name}</h3><p>${description}</p>${external(href,label)}</article>`
).join('');
get('roadmap-grid').innerHTML = roadmap.map(([title, description, output], index) => `
  <li><span class="road-number mono">${two(index)}</span><h3>${title}</h3><p>${description}</p><strong class="mono">OUTPUT: ${output}</strong></li>`
).join('');
get('resource-list').innerHTML = resources.map(([title, description, href], index) => `
  <a class="resource" href="${href}" target="_blank" rel="noopener"><span class="mono">${two(index)}</span><span><strong>${title}</strong><small>${description}</small></span><span class="arrow" aria-hidden="true"></span></a>`
).join('');
