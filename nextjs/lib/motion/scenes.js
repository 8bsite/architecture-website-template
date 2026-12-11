// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:buildings
  motionKit.scene('buildings', () => {
    const section = document.getElementById('buildings');
    const pin = section.querySelector('.bl__pin');
    const track = section.querySelector('.bl__track');
    const items = [...track.querySelectorAll('.bl__item')].filter(item => item.querySelector('.bl__shift > .bl__img'));
    const span = (name, a, b, d) => {
      const start = Math.min(Math.max(a, 0), d), end = Math.max(Math.min(Math.max(b, 0), d), start + 1);
      return {
        [`--buildings-${name}-a`]: start.toFixed(1) + 'px', [`--buildings-${name}-b`]: end.toFixed(1) + 'px',
        [`--buildings-${name}-from`]: Math.min(1, Math.max(0, (start - a) / (b - a))).toFixed(4),
        [`--buildings-${name}-to`]: Math.min(1, Math.max(0, (Math.min(end, d) - a) / (b - a))).toFixed(4)
      };
    };
    motionKit.measure(() => {
      const d = Math.max(0, track.scrollWidth - pin.clientWidth), view = innerWidth, row = track.getBoundingClientRect().left;
      motionKit.set(section, { '--buildings-d': d + 'px' });
      items.forEach(item => {
        const box = item.getBoundingClientRect(), left = track.offsetLeft + box.left - row, w = box.width;
        motionKit.set(item, { ...span('depth', left - view, left + w, d), ...span('resolve', left - view * 1.02, left - view * .58, d) });
      });
    });
  });

  // scene-script:scan
  motionKit.scene('scan', () => {
    const section = document.getElementById('scan');
    const frame = section.querySelector('.sc__frame');
    const line = section.querySelector('.sc__line');
    const list = section.querySelector('.sc__steps');
    const steps = [...section.querySelectorAll('.sc__step')];
    const ticks = [...section.querySelectorAll('.sc__tick')];
    let started = false;
    motionKit.measure(() => motionKit.set(line, { '--scan-frame-w': frame.clientWidth + 'px' }));
    motionKit.track(list, 'top 70%', 'bottom 55%', progress => {
      if (!started && progress <= 0) return;
      started = true;
      const lit = Math.min(steps.length - 1, Math.floor(Math.min(progress / .8, .999) * steps.length));
      steps.forEach((step, index) => step.toggleAttribute('data-lit', index === lit));
      ticks.forEach((tick, index) => tick.toggleAttribute('data-lit', index <= lit));
    });
  });

  // scene-script:floors
  motionKit.scene('floors', () => {
    const section = document.getElementById('floors');
    const frame = section.querySelector('.fl__frame');
    const list = section.querySelector('.fl__list');
    const slices = [...section.querySelectorAll('.fl__slice')];
    const floors = [...section.querySelectorAll('.fl__floor')];
    const last = slices.length - 1;
    let amplitude = 0;
    motionKit.measure(() => { amplitude = Math.min(64, frame.clientWidth * .16); });
    motionKit.track(list, 'top 62%', 'bottom 62%', progress => {
      const reading = progress * last;
      const envelope = Math.sin(Math.PI * progress);
      slices.forEach((slice, index) => motionKit.set(slice, { translate: `${(envelope * amplitude * Math.min(1, Math.abs(index - reading)) * (index % 2 ? 1 : -1)).toFixed(2)}px 0` }));
      const active = Math.round(reading);
      floors.forEach((floor, index) => floor.toggleAttribute('data-active', index === active));
    });
  });
}
