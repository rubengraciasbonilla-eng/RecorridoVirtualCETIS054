    const carousel = document.querySelector('.carousel');
    const overlay = document.getElementById('overlay');
    const expandedImg = document.getElementById('expandedImg');

    // Pausar animación al pasar el mouse
    carousel.addEventListener('mouseenter', () => {
      carousel.style.animationPlayState = 'paused';
    });

    carousel.addEventListener('mouseleave', () => {
      if (overlay.style.display === "none" || !overlay.style.display) {
        carousel.style.animationPlayState = 'running';
      }
    });

    // Ampliar imagen al hacer clic
    document.querySelectorAll('.carousel-item img').forEach(img => {
      img.addEventListener('click', () => {
        expandedImg.src = img.src;
        overlay.style.display = 'flex';
        carousel.style.animationPlayState = 'paused';
      });
    });

    // Cerrar overlay al hacer clic fuera de la imagen
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeImage();
    });

    // 🔹 Función para cerrar con el tache
    function closeImage() {
      overlay.style.display = 'none';
      carousel.style.animationPlayState = 'running';
      expandedImg.src = '';
    }
  