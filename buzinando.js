// window.addEventListener("load", () =>  {
// const som = document.getElementById("buzinando");
// som.play();
// });

// window.addEventListener("load", () => {
//   const som = document.getElementById("buzina");
//   som.muted = true;
//   som.play().then(() => {
//     som.muted = false; // desmuta depois que começou
//   }).catch(erro => console.log("Autoplay bloqueado:", erro));
// });


window.addEventListener("load", () => {
  const som = document.getElementById("buzina");

  // Função que toca o som na primeira interação do usuário
  function tocarSom() {
    som.play()
      .then(() => {
        console.log("Som tocando!");
      })
      .catch(err => {
        console.log("Erro ao tocar som:", err);
      });

    // Remove os listeners depois de tocar uma vez
    document.removeEventListener("click", tocarSom);
    document.removeEventListener("keydown", tocarSom);
    document.removeEventListener("scroll", tocarSom);
  }

  // Adiciona listeners para detectar a primeira interação do usuário
  document.addEventListener("click", tocarSom, { once: true });
  document.addEventListener("keydown", tocarSom, { once: true });
  document.addEventListener("scroll", tocarSom, { once: true });
});
