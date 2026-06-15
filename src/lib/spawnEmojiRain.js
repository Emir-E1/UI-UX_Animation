export function spawnEmojiRain(container, emojiSrc, emojiAlt) {
  if (!container) return;

  const end = Date.now() + 1000;

  const interval = setInterval(() => {
    if (Date.now() >= end) return clearInterval(interval);

    const wrap = document.createElement("div");
    wrap.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: -40px;
      width: 36px;
      height: 36px;
      pointer-events: none;
      will-change: transform;
    `;

    wrap.innerHTML = `
      <picture>
        <source srcset="https://fonts.gstatic.com/s/e/notoemoji/latest/${emojiSrc}/512.webp" type="image/webp" />
        <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/${emojiSrc}/512.gif" alt="${emojiAlt}" width="36" height="36" />
      </picture>
    `;

    container.appendChild(wrap);

    const drift = (Math.random() - 0.5) * 100;
    const rotation = (Math.random() - 0.5) * 360;
    const speed = 2 + Math.random() * 3;
    let y = 0;
    let vy = speed;
    let opacity = 1;

    function tick() {
      vy += 0.2;
      y += vy;
      opacity = Math.max(0, 1 - y / window.innerHeight);

      wrap.style.transform = `
        translateY(${y}px)
        translateX(${drift * (y / window.innerHeight)}px)
        rotate(${rotation * (y / window.innerHeight)}deg)
      `;
      wrap.style.opacity = opacity;

      if (opacity > 0) {
        requestAnimationFrame(tick);
      } else {
        wrap.remove();
      }
    }

    requestAnimationFrame(tick);
  }, 30);
}
