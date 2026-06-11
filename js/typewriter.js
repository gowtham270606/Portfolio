// ===== TYPEWRITER EFFECT =====
function typewriter(elId, strings, speed, deleteSpeed, pause) {
  speed       = speed       || 80;
  deleteSpeed = deleteSpeed || 40;
  pause       = pause       || 1800;

  const el = document.getElementById(elId);
  if (!el) return;

  let si = 0, ci = 0, deleting = false;

  function tick() {
    const s = strings[si];
    el.textContent = deleting ? s.slice(0, ci--) : s.slice(0, ci++);

    if (!deleting && ci > s.length) {
      deleting = true;
      setTimeout(tick, pause);
      return;
    }
    if (deleting && ci < 0) {
      deleting = false;
      si = (si + 1) % strings.length;
      ci = 0;
    }
    setTimeout(tick, deleting ? deleteSpeed : speed);
  }

  tick();
}

// Home section typewriter
typewriter('typewriter', [
  'I like to build new things.',
  'I love solving complex problems.',
  'I love learning new tech.',
  'I love collaborating with others.',
]);

// About section typewriter
typewriter('typewriter2', [
  'building web apps',
  'solving DSA problems',
  'learning new technologies',
  'writing clean code',
], 70, 35, 1500);
