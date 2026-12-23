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

const body= document.querySelector("body")


const barreDeRecherche = document.querySelector("#barrederecherche");
const pages={
  "semi":"semi.html", 
  "graine":"semi.html",
  "trou":"semi.html",
  "repiquage":"repiquage.html",
  "plante":"repiquage.html",
  "outil":"suivi.html",
  "matériels":"suivi.html"
};

barrederecherche.addEventListener('keydown',(e)=>{
  if(e.key === 'Enter'){
    e.preventDefault();
    const motCle = barreDeRecherche.value.trim().toLowerCase();

    if(pages[motCle]){
      window.location.href = pages[motCle];
    } else{
      // creation boite d'alerte
          const boxAlerte= document.createElement("div");
          const titre= document.createElement("h4");
          const msgAlerte= document.createElement("p");
          const ok= document.createElement("button");
          const blocage = document.createElement("div");

          ok.textContent= `❎`
          titre.textContent= `Alerte`
          msgAlerte.textContent= `Désolé, votre mot (${motCle}) est introuvable. Veuillez le changer. Merci!`

          boxAlerte.appendChild(ok);
          boxAlerte.appendChild(titre);
          boxAlerte.appendChild(msgAlerte);

          ok.style.border= "none";
          ok.style.backgroundColor="transparent";


          boxAlerte.style.backgroundColor= "#CFE39E";
          boxAlerte.style.display= "flex";
          boxAlerte.style.flexDirection= "column";
          boxAlerte.style.color= "#000000";
          boxAlerte.style.borderRadius= "15px";
          boxAlerte.style.textAlign="center";
          boxAlerte.style.width = "20%";
          boxAlerte.style.border="1px solid #0C9200";
          boxAlerte.style.gap= "10px";
          boxAlerte.style.position = "fixed";
          boxAlerte.style.top = "15%";
          boxAlerte.style.left = "70%";
          boxAlerte.style.zIndex = "999";
          document.body.style.overflow = "hidden";


          blocage.style.position = "fixed";
          blocage.style.top = "0px";
          blocage.style.left = "0px";
          blocage.style.width = "100%";
          blocage.style.height = "100%";
          blocage.style.backgroundColor = "rgba(0, 0, 0, 0.5)"; 
          blocage.style.zIndex = "998";

          document.body.appendChild(blocage);
          body.append(boxAlerte);

          //fonction du boutton ok
          ok.addEventListener("click", function(){
            boxAlerte.remove();
            blocage.remove();
            document.body.style.overflow = ""; 
          });
    }
  }
});

 // Element navabarre déroulant:

 


