// Progressive enhancement. With scripts disabled the two plates and all readings stay visible.
const cast = document.querySelector<HTMLElement>('[data-cast]');
if (cast) {
  const machines = document.querySelector<HTMLElement>('[data-machines]')!;
  const parts = document.querySelector<HTMLElement>('[data-parts]')!;
  const marker = document.querySelector<HTMLElement>('.key i')!;
  const pilgrims = document.querySelectorAll<HTMLElement>('[data-pilgrim]');
  const people = cast.querySelectorAll('button');
  const objects = Array.from(parts.querySelectorAll('button'));
  const readings = document.querySelectorAll<HTMLElement>('[data-reading]');

  function locate(index: number) {
    const selected = objects[index];
    marker.hidden = !selected;
    if (selected) {
      marker.style.left = selected.dataset.x + '%';
      marker.style.top = selected.dataset.y + '%';
    }
    objects.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      readings[i].hidden = i !== index;
    });
  }

  function focusOn(index: number) {
    const all = index === pilgrims.length;
    people.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    pilgrims[0].parentElement!.hidden = all;
    pilgrims.forEach((figure, i) => figure.hidden = i !== index);
    document.querySelectorAll<HTMLElement>('[data-edge]').forEach(edge => {
      edge.hidden = !all && !edge.dataset.edge!.split(' ').includes(String(index));
    });
    machines.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.machine) === index));
    });
    objects.forEach(button => button.hidden = !all && Number(button.dataset.actor) !== index);
    const first = objects.findIndex(button => !button.hidden);
    document.querySelector<HTMLElement>('[data-no-key]')!.hidden = first !== -1;
    locate(first);
  }

  people.forEach((button, i) => button.addEventListener('click', () => focusOn(i)));
  machines.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => focusOn(Number(button.dataset.machine)));
  });
  objects.forEach((button, i) => button.addEventListener('click', () => locate(i)));
  focusOn(0);
  cast.hidden = machines.hidden = parts.hidden = false;
}

export {};
