// smooth custom cursor script
const cursor = document.createElement('div');
cursor.classList.add('cursor');
document.body.appendChild(cursor);

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

// track mouse position
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// smooth follow effect
function animate() {
  // "lerp" formula: current + (target - current) * smoothing
  cursorX += (mouseX - cursorX) * 0.6; // adjust 0.15 for speed (lower = slower, smoother)
  cursorY += (mouseY - cursorY) * 0.6;

  cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;

  requestAnimationFrame(animate);
}

animate();

// hover grow effect
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});



