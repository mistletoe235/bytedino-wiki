const filters = document.querySelectorAll('[data-filter]');
for (const button of filters)
  button.addEventListener('click', () => {
    const value = button.dataset.filter;
    for (const option of filters) option.setAttribute('aria-pressed', String(option === button));
    for (const card of document.querySelectorAll('[data-group]'))
      card.hidden = value !== '-1' && value !== card.dataset.group;
  });
const menus = document.querySelectorAll('details.language, details.mobile');
document.addEventListener('click', (event) => {
  for (const menu of menus) if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape')
    for (const menu of menus)
      if (menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
});
for (const menu of menus)
  menu.addEventListener('toggle', () => {
    if (menu.open) for (const other of menus) if (menu !== other) other.open = false;
  });
const current = document.querySelector('aside [aria-current]');
if (current && current.offsetTop > current.parentElement.clientHeight - 70)
  current.parentElement.scrollTop = current.offsetTop - 120;

// A cross-origin IDE cannot always fetch the source PNG. Give its native
// share-link drop handler one stack and keep the file download independent.
document.addEventListener('dragstart', (event) => {
  const img = event.target.closest?.('img.scriptImg');
  if (!img || !event.dataTransfer) return;
  const share = 'https://cocube.fun/blocks/#scripts=' + img.dataset.script;
  event.dataTransfer.clearData();
  event.dataTransfer.setData('text/uri-list', share);
  event.dataTransfer.setData('text/plain', share);
  event.dataTransfer.effectAllowed = 'copy';
});

// A loopback URL cannot be opened on another computer.
const copyLesson = document.querySelector('[data-copy-lesson]');
if (
  copyLesson &&
  location.protocol === 'https:' &&
  !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) &&
  navigator.clipboard
) {
  copyLesson.hidden = false;
  copyLesson.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname);
      copyLesson.textContent = copyLesson.dataset.copied;
    } catch {
      window.prompt(copyLesson.dataset.copyLesson, location.origin + location.pathname);
    }
  });
}
