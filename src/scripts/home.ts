import { MESSAGE_KEY, shift } from '../data/cipher';

// Hero: a working Caesar cipher over the community's name.
const cipher = document.querySelector<HTMLElement>('.cipher');
const slider = cipher?.querySelector('input');
const label = cipher?.querySelector('label');
const action = cipher?.querySelector('button');

if (cipher && slider && label && action) {
  const { solved = '', locked = '', scramble = '', solve = '' } = cipher.dataset;
  const rows = [...document.querySelectorAll<HTMLElement>('.wall .row')].map((row) => ({
    name: row.dataset.name ?? '', offset: Number(row.dataset.offset), cells: [...row.children],
  }));
  let key = 0;
  let timer = 0;

  const show = (next: number) => {
    key = next;
    slider.value = String(key);
    for (const { name, offset, cells } of rows) {
      const text = shift(name, offset + key);
      cells.forEach((cell, index) => { cell.textContent = text[index]; });
    }
    label.textContent = key ? `${locked} ${key}` : solved;
    action.textContent = key ? solve : scramble;
  };
  const crack = () => {
    clearInterval(timer);
    timer = window.setInterval(() => {
      if (key > 0) show(key - 1);
      if (key === 0) clearInterval(timer);
    }, 90);
  };

  slider.addEventListener('input', () => {
    clearInterval(timer);
    show(Number(slider.value));
  });
  action.addEventListener('click', () => {
    clearInterval(timer);
    if (key) crack();
    else show(13);
  });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && scrollY < innerHeight) {
    show(13);
    crack();
  }
}

// Fields and posters: one open item per list, by click, keyboard or mouse hover.
for (const list of document.querySelectorAll('[data-choices]')) {
  const choices = [...list.querySelectorAll<HTMLElement>('[data-choice]')];
  for (const choice of choices) {
    const button = choice.querySelector('button');
    const open = () => {
      for (const item of choices) {
        const state = item === choice;
        item.toggleAttribute('data-open', state);
        const control = item.querySelector('button');
        control?.setAttribute(control.hasAttribute('aria-expanded') ? 'aria-expanded' : 'aria-pressed', String(state));
      }
    };
    button?.addEventListener('click', open);
    button?.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') open(); });
  }
}

// Collaborations: the multiplication sign turns and the next partner's name solves itself.
const collaborations = document.querySelector<HTMLElement>('#collaborations');
const next = collaborations?.querySelector<HTMLElement>('[data-next]');

if (collaborations && next) {
  const names = [...collaborations.querySelectorAll<HTMLElement>('[data-name]')];
  const panels = [...collaborations.querySelectorAll('[data-panel]')];
  const buttons = [...collaborations.querySelectorAll('.partners button')];
  let current = 0;
  let turns = 0;
  let timer = 0;

  const select = (index: number) => {
    if (index === current) return;
    clearInterval(timer);
    names[current].textContent = names[current].dataset.name ?? '';
    current = index;
    turns += 1;
    next.style.transform = `rotate(${turns * 90}deg)`;
    names.forEach((name, item) => name.toggleAttribute('data-open', item === index));
    panels.forEach((panel, item) => panel.toggleAttribute('data-open', item === index));
    buttons.forEach((button, item) => button.setAttribute('aria-pressed', String(item === index)));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const name = names[index];
    const solved = name.dataset.name ?? '';
    let key = 9;
    name.textContent = shift(solved, key);
    timer = window.setInterval(() => {
      key -= 1;
      name.textContent = shift(solved, key);
      if (key === 0) clearInterval(timer);
    }, 60);
  };

  next.addEventListener('click', () => select((current + 1) % names.length));
  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
}

// Closing message, locked with the same cipher.
const reveal = document.querySelector<HTMLButtonElement>('#message button');
reveal?.addEventListener('click', () => {
  const unlocked = reveal.toggleAttribute('data-unlocked');
  reveal.textContent = (unlocked ? reveal.dataset.lock : reveal.dataset.reveal) ?? '';
  for (const line of document.querySelectorAll<HTMLElement>('[data-line]')) {
    const text = line.dataset.line ?? '';
    line.textContent = unlocked ? text : shift(text, MESSAGE_KEY);
  }
});
