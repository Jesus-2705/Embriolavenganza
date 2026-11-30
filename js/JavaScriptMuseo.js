document.addEventListener("DOMContentLoaded", () => {
  const btnStartAr = document.getElementById("btn-start-ar");

  btnStartAr.addEventListener("click", () => {
    console.log("Botón Iniciar AR listo. A-Frame cargado:", typeof AFRAME !== "undefined");
  });
});



















