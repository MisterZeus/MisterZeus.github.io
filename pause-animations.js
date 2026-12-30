// Adds a "Pause animations" button beside the first guides' heading. The looping previews never stop
// on their own, so people who find movement distracting need a way to stop them
// (WCAG 2.2.2). Each one sits in a <picture> whose <source> is its still image, shown when
// the reader asks for reduced motion. Pausing makes that <source> always apply.

(() => {
  const REDUCED = '(prefers-reduced-motion: reduce)';
  const stills = [...document.querySelectorAll('picture > source')].filter(s => s.media === REDUCED);
  const heading = document.getElementById('guides');
  if (!stills.length || !heading) return;

  const button = document.createElement('button');
  button.type = 'button';
  let paused = false;

  function show() {
    for (const s of stills) s.media = paused ? 'all' : REDUCED;
    button.textContent = paused ? 'Play animations' : 'Pause animations';
  }

  button.addEventListener('click', () => { paused = !paused; show(); });

  // With reduced motion the stills already show, so there is nothing to pause.
  const reduced = matchMedia(REDUCED);
  const update = () => { button.hidden = reduced.matches; };
  reduced.addEventListener('change', update);

  show();
  update();
  heading.after(button);
})();
