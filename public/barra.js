// Barra compacta: cuando el título grande de la cabecera sale de la pantalla,
// aparece una barra delgada fija arriba con el mismo título. Se usa en el chat y en el panel.
(() => {
  const titulo = document.querySelector(".cabecera h1");
  if (!titulo || !("IntersectionObserver" in window)) return;
  const barra = document.createElement("div");
  barra.className = "barra-compacta";
  barra.setAttribute("aria-hidden", "true"); // el título ya existe en la cabecera para lectores de pantalla
  barra.textContent = titulo.textContent;
  document.body.prepend(barra);
  new IntersectionObserver(([e]) => barra.classList.toggle("visible", !e.isIntersecting),
    { rootMargin: "-48px 0px 0px 0px" }).observe(titulo);
})();