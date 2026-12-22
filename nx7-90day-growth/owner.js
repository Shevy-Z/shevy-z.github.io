(() => {
  const area = document.querySelector('.drag-area');
  const link = area.querySelector('.activity');
  let grab = null;
  let dragged = false;

  // Matching percentage offsets keep the whole link in bounds on resize or rotation.
  function moveTo(left, top) {
    const bounds = area.getBoundingClientRect();
    const rect = link.getBoundingClientRect();
    const ratio = (value, space) => 100 * Math.min(1, Math.max(0, value / Math.max(1, space)));
    const x = ratio(left - bounds.left, bounds.width - rect.width);
    const y = ratio(top - bounds.top, bounds.height - rect.height);
    link.style.left = x + '%';
    link.style.top = y + '%';
    link.style.right = link.style.bottom = 'auto';
    link.style.transform = 'translate(-' + x + '%, -' + y + '%)';
  }

  link.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = link.getBoundingClientRect();
    dragged = false;
    grab = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
    link.setPointerCapture(event.pointerId);
  });

  link.addEventListener('pointermove', event => {
    if (!grab || event.pointerId !== grab.id) return;
    const dx = event.clientX - grab.x;
    const dy = event.clientY - grab.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    dragged = true;
    moveTo(grab.left + dx, grab.top + dy);
  });

  link.addEventListener('lostpointercapture', event => {
    if (grab && event.pointerId === grab.id) grab = null;
  });

  link.addEventListener('click', event => {
    // A drag can emit a native click on release. Keyboard activation has detail 0.
    if (dragged && event.detail > 0) event.preventDefault();
  });

  link.addEventListener('keydown', event => {
    const step = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[event.key];
    if (!step) return;
    event.preventDefault();
    const rect = link.getBoundingClientRect();
    moveTo(rect.left + step[0], rect.top + step[1]);
  });
})();
