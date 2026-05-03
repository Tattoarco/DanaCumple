
  let cur = 0;
  const pages = document.querySelectorAll('.page');
  const tabs  = document.querySelectorAll('.tab-btn');

  window.goTo = function(idx) {
  pages[cur].classList.remove('active');
  tabs[cur].classList.remove('active');
  cur = idx;
  pages[cur].classList.add('active');
  tabs[cur].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (idx === 3) setTimeout(launchConfetti, 500);
};

window.loadPhoto = function(phId, prevId, input) {
  if (!input.files[0]) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById(phId).style.display = 'none';
    const img = document.getElementById(prevId);
    img.src = e.target.result;
    img.style.display = 'block';
  };
  reader.readAsDataURL(input.files[0]);
};

window.launchConfetti = function() {
  const zone = document.getElementById('confettiZone');
  zone.innerHTML = '';
  const colors = ['#c0607a','#a8780a','#5e8c46','#8a3a52','#d4c0a0','#e07898','#4a6e35'];
  for (let i = 0; i < 36; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = 4 + Math.random() * 6;
    el.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${Math.random()>.5?'50%':'1px'};
      animation-duration:${1.2+Math.random()*1.6}s;
      animation-delay:${Math.random()*.5}s;
    `;
    zone.appendChild(el);
  }
};
