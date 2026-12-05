const theme = document.querySelector('#theme');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.textContent = dark ? '☀' : '☾';
}
try { setTheme(localStorage.getItem('theme') === 'dark'); } catch { setTheme(false); }
theme.addEventListener('click', () => {
  setTheme(theme.getAttribute('aria-pressed') !== 'true');
  try { localStorage.setItem('theme', document.documentElement.dataset.theme); } catch {}
});

const cards = [...document.querySelectorAll('[data-group]')];
const filters = [...document.querySelectorAll('.filters button')];
for (const button of filters) {
  button.addEventListener('click', () => {
    for (const item of filters) item.setAttribute('aria-pressed', String(item === button));
    for (const card of cards) card.hidden = button !== filters[0] && card.dataset.group !== button.textContent;
  });
}
const commands = new Map([
  ['help', 'Commands: help, whoami, ls, skills, contact, clear'],
  ['whoami', 'Jomal Sanish · Software engineer and generative AI developer'],
  ['ls', cards.map(card => card.querySelector('h3').textContent).join('\n')],
  ['skills', 'Python, FastAPI, React, LangChain, Qdrant, SQL and Docker'],
  ['contact', 'jomalsanish@gmail.com']
]);
const output = document.querySelector('#output');
const input = document.querySelector('#command');
function run(command) {
  const name = command.trim().toLowerCase();
  if (!name) return;
  if (name === 'clear') output.textContent = '';
  else output.textContent += '\n❯ ' + command + '\n' + (commands.get(name) ?? 'Unknown command. Type help for the command list.');
  output.scrollTop = output.scrollHeight;
}
for (const name of commands.keys()) {
  const shortcut = document.createElement('button');
  shortcut.textContent = name;
  shortcut.addEventListener('click', () => run(name));
  document.querySelector('#shortcuts').append(shortcut);
}
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  run(input.value);
  input.value = '';
});
document.querySelector('#clear').addEventListener('click', () => run('clear'));

const header = document.querySelector('header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-offset', (header.offsetHeight + 8) + 'px');
}).observe(header);

let previousScroll = Math.max(0, window.scrollY);
let travel = 0;
window.addEventListener('scroll', () => {
  const position = Math.max(0, window.scrollY);
  const delta = position - previousScroll;
  if (!delta) return;
  previousScroll = position;
  if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
  travel += delta;
  if (position <= header.offsetHeight || travel <= -4) {
    header.classList.remove('scroll-hidden');
  } else if (travel >= 10) {
    header.classList.add('scroll-hidden');
  }
}, { passive: true });
