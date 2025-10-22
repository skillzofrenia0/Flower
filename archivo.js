 document.addEventListener("DOMContentLoaded", () => {

  function addZoom(img) {
    img.addEventListener("dblclick", () => {
      const overlay = document.createElement("div");
      overlay.style.cssText = `
        position: fixed; top:0; left:0; width:100%; height:100%;
        background: rgba(0,0,0,0.8); display:flex;
        align-items:center; justify-content:center; cursor:zoom-out; z-index:1000;
      `;
      const zoomImg = document.createElement("img");
      zoomImg.src = img.src;
      zoomImg.style.maxWidth = "90%";
      zoomImg.style.maxHeight = "90%";
      zoomImg.style.borderRadius = "10px";
      overlay.appendChild(zoomImg);
      overlay.addEventListener("click", () => overlay.remove());
      document.body.appendChild(overlay);
    });
  }

  function initCarrusel(carrusel) {
    const inner = carrusel.querySelector(".carrusel-inner");
    if (!inner) return;

    let pos = 0;
    const speed = 0.5;
    let animando = true;
    let totalWidth = 0;

    // Pausa al pasar mouse
    carrusel.addEventListener("mouseenter", () => animando = false);
    carrusel.addEventListener("mouseleave", () => animando = true);

    // Duplicar imágenes y calcular totalWidth
    function actualizarCarrusel() {
      const imgs = inner.querySelectorAll("img");
      if (imgs.length === 0) return;

      // Evitar duplicar múltiples veces
      if (!inner.dataset.duplicado) {
        imgs.forEach(img => inner.appendChild(img.cloneNode(true)));
        inner.dataset.duplicado = "true";
      }

      totalWidth = 0;
      // Solo sumamos la mitad (original)
      const count = imgs.length;
      for (let i = 0; i < count; i++) {
        totalWidth += imgs[i].offsetWidth + parseInt(getComputedStyle(imgs[i]).marginRight);
      }

      inner.querySelectorAll("img").forEach(addZoom);
    }

    // Animación infinita
    function mover() {
      function anim() {
        if (animando && totalWidth > 0) {
          const direction = carrusel.dataset.direction || "left";
          if (direction === "left") {
            pos -= speed;
            if (pos <= -totalWidth) pos = 0;
          } else {
            pos += speed;
            if (pos >= 0) pos = -totalWidth;
          }
          inner.style.transform = `translateX(${pos}px)`;
        }
        requestAnimationFrame(anim);
      }
      anim();
    }

    // Esperar a que todas las imágenes estén cargadas antes de iniciar
    const imgsInicial = inner.querySelectorAll("img");
    let cargadas = 0;
    imgsInicial.forEach(img => {
      if (img.complete) cargadas++;
      else img.onload = () => { cargadas++; };
    });

    const checkLoad = setInterval(() => {
      if (cargadas >= imgsInicial.length) {
        clearInterval(checkLoad);
        actualizarCarrusel();
        mover();
      }
    }, 50);

    // Método para agregar imágenes dinámicamente
    carrusel.addImage = function(img) {
      img.onload = () => {
        inner.appendChild(img);
        actualizarCarrusel();
      };
      addZoom(img);
    };
  }

  // Inicializar todos los carruseles
  document.querySelectorAll(".carrusel").forEach(initCarrusel);

  // Función global para agregar imagen desde admin
  window.addToCarrusel = function(tipo, url) {
    const carrusel = document.querySelector(`#carrusel-${tipo.toLowerCase()}`);
    if (!carrusel) return;

    const img = document.createElement("img");
    img.src = url.startsWith("http") ? url : url; // ajustar según tu servidor
    img.alt = tipo;

    if (carrusel.addImage) carrusel.addImage(img);
    else {
      carrusel.querySelector(".carrusel-inner").appendChild(img);
      addZoom(img);
    }
  };

});
