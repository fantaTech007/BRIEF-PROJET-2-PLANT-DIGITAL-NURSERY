const titres = document.querySelectorAll("#clique, .titr h2");
const contenus = document.querySelectorAll(".cache, .cycle-vie");

titres.forEach(function (titre, numero) {
  titre.addEventListener("click", function () {
    contenus[numero].toggleAttribute("hidden");
  });
});