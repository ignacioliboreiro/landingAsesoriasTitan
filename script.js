const WA = '5492932503637';
const MSG = encodeURIComponent('Hola Emilio! Vi tu página y quiero saber más sobre las asesorías TITAN.');

function openWA() {
  window.open('https://wa.me/' + WA + '?text=' + MSG, '_blank');
}

function toggleFaq(el) {
  const item = el.parentElement;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}