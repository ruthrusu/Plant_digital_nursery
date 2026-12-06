let mesPlaceholders = [
  "ex: Semis",
  "ex: Koffi Diabaté",
  "mm/dd/yyyy",
  "ex: préparer le sol",
  "ex: Sol sec, reforcer..."
];


function newligne() {
  let tableau = document.getElementById("tableau");
  let ligne = document.createElement("tr");


  for (let i = 0; i < 5; i++) {
    let td = document.createElement("td");
    td.className = "info" + (i + 1);
    td.contentEditable = "true";
    td.setAttribute("data-placeholder", mesPlaceholders[i]);
    ligne.appendChild(td);
  }


  let supprimer = document.createElement("td");
  supprimer.innerHTML = `<button onclick="supprimerLigne(this)">❎</button>`;
  ligne.appendChild(supprimer);

  tableau.appendChild(ligne);
}


function ajouter() {
  newligne();
}


function supprimerLigne(bouton) {
  bouton.parentElement.parentElement.remove();
}