const deck = document.getElementById('slide-deck'), slides = [...deck.querySelectorAll('.case-slide')];
const previous = document.getElementById('prev-slide'), next = document.getElementById('next-slide');
const dots = [...document.querySelectorAll('.deck-pagination button')], selector = document.getElementById('slide-select');
let active = 0;
function showSlide(index) {
  if(index < 0 || index >= slides.length) return;
  active = index;
  slides.forEach((slide,i) => slide.hidden = i !== active);
  dots.forEach((dot,i) => i === active ? dot.setAttribute('aria-current','true') : dot.removeAttribute('aria-current'));
  previous.disabled = active === 0;
  next.disabled = active === slides.length - 1;
  selector.value = String(active);
  document.getElementById('slide-number').textContent = (active+1)+' / '+slides.length;
  document.getElementById('slide-status').textContent = 'Slide '+(active+1)+' de '+slides.length+': '+slides[active].dataset.title;
}
previous.addEventListener('click', () => showSlide(active-1));
next.addEventListener('click', () => showSlide(active+1));
dots.forEach((dot,i) => dot.addEventListener('click', () => showSlide(i)));
selector.addEventListener('change', () => showSlide(Number(selector.value)));
deck.addEventListener('keydown', e => { if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){e.preventDefault();showSlide(active+(e.key==='ArrowRight'?1:-1));} });
showSlide(0);
