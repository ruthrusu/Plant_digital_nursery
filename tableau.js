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


//Pour la barre de recherche


const barreDeRecherche = document.querySelector("#barrederecherche");
const pages= {"semi":"semi.html", "graine":"semi.html", "trou":"semi.html", "repiquage":"repiquage.html","plante":"repiquage.html","outil":"suivi.html","matériels":"suivi.html"};

barrederecherche.addEventListener('keydown',(e)=>{
  if(e.key === 'Enter'){
    e.preventDefault();
    const motCle = barreDeRecherche.value.trim().toLowerCase();

    if(pages[motCle]){
      window.location.href = pages[motCle];
    } else{
       alert(`Désolé aucune page ne correspont à votre mot: "${motCle}" veillez entrer un autre mot.`);
    }
  }
});


