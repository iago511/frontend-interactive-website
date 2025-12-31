const car = document.querySelector('.hero-car');

if (window.innerWidth > 900) {
  window.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    car.style.transform = `
      translate(${x}px, ${y}px)
      scale(1)
    `;
  });
}
