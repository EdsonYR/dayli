TweenLite.defaultEase = Linear.easeNone;
const time = 3;
const d = 0.2;
const master = new TimelineMax({repeat:-1, yoyo:true, paused:true});

TweenMax.set(".flower, .leftleaf, .rightleaf", { transformOrigin:"center bottom"});

for (i = 1; i < 5; i++) {
  tl = new TimelineMax();
  tl.to("#tulip" + i + " .flower", time, {rotation: -20}, 0);
  tl.to("#tulip" + i + " .leftleaf", time, {rotation: 5}, 0);
  tl.to("#tulip" + i + " .rightleaf", time, {rotation: 5}, 0);
  tl.to(".stemStart" + i , time, {morphSVG:".stemEnd" + i}, 0);
  master.add(tl, (i-1) * d);
}

master.play();

// Efecto de corazones al hacer click en "Send Love"
document.getElementById('send-love-btn').addEventListener('click', function() {
  const heartContainer = document.createElement('div');
  heartContainer.style.position = 'fixed';
  heartContainer.style.inset = '0';
  heartContainer.style.pointerEvents = 'none';
  heartContainer.style.zIndex = '9999';
  document.body.appendChild(heartContainer);

  const colors = ['#7648a6', '#dcb8ff', '#451274', '#5d2e8c'];
  const count = 40;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'material-symbols-outlined';
    heart.innerHTML = 'favorite';
    heart.style.position = 'absolute';
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    heart.style.left = (Math.random() * 100) + '%';
    heart.style.top = (Math.random() * 100) + '%';
    heart.style.opacity = '0';
    heart.style.transform = 'scale(0)';
    heart.style.fontVariationSettings = "'FILL' 1";
    
    heartContainer.appendChild(heart);

    const tlHeart = new TimelineMax();
    
    // Aparecen y flotan un poco
    tlHeart.to(heart, 0.6, { opacity: 1, scale: 1, y: -20, ease: Back.easeOut.config(2) }, Math.random() * 0.5);

    // "Explotan" como una burbuja después de 1 segundo
    tlHeart.to(heart, 0.2, { scale: 4, opacity: 0, ease: Power3.easeOut }, "+=1");
  }

  // Limpiar el DOM después de que termine la animación
  setTimeout(() => heartContainer.remove(), 3000);
});