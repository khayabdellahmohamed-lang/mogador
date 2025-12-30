let hôtel = {
nom:"Mogador",
ville:"Casablanca",
email:"Mogadorhotel@gmail.ma",
classement:"5 etoiles",
nbretage : 4,
   profile: {
     telephone:"+212 (0) 524 42 52 00 12 ",
      adresse:"Av. Pasteur, Casablanca 20000",
      ville:"Casablanca",    
   },
   chambre: {
    typechambre : ["single","duo","trio","familiale","suite","studio"],
    nbrchambre:80,
    numchambre:"",
    prixparnuit:"",
    état: ["libre","occupée","nettoyage"],
  },
  réservation: {
   idreservation:"",
   datedébut:"",
   datefin:"",
   statut: ["confirmée","annulée","terminée"],
  },
  client: {
    cin :"",
    nom : "",
    prenom: "",
    nationalité :"",
    sexe :"",
    email:"",
  },
  Employe:{
    idEmploye:"",
    nom:"",
    poste:["réceptionniste","ménage","manager"],
    salaire:"",
    téléphone:"",
  },
  Facture :{
    idFacture:"",
    reservationld:"",
    montantTotal:"",
    datePaiement:"",
    modePaiement:["cash","carte","virement"],
  },
 };


function addclient(cin,nom,prenom,nationalité,sexe,email) {
  const newclient= {
    cin: cin,
    nom: nom,
    prenom: prenom,
    nationalité: nationalité,
    sexe: sexe,
    email: email,
};
    client.push(newclient);
    console.log("client ajouté :", newclient)
}


function getAllclients() {
  console.log("Liste des clients  :");
  client.forEach(client => console.log(client));
}

function getclientBycin(cin) {
 const client = client.find(client => client.cin === cin);
 console.log("client trouvé :", client)
}



function updateclient(cin, newemail) {
 const index = client.findindex(client => client.cin === cin);
 if(index !== -1){
  client[index].email = newemail;
  console.log("client mis a jour:", client[index]);
 } else {
   console.log("client non trouvé pour la mise a jour. ");
 }

}


function deleteclient(cin) {
 const index = client.findindex(client => client.cin === cin);
 if (index !== -1) {
  client.splice(index, 1);
  console.log('client avec cin ${cin} supprimé.');
} else {
    console.log("client non trouvé pour la suppression. ");
  }
}


function addchambre(typechambre,nbrchambre,numchambre,prixparnuit,état) {
  const newchambre = {
   typechambre: typechambre,
   nbrhambre: nbrchambre,
   numchambre: numchambre,
   prixparnuit: prixparnuit,
   état: état,
};
 chambres.push(newchambre);
 console.log("Chambre ajouté :",newchambre);
}



function getAllchambres() {
 console.log("Liste des chambres :");
 chambres.forEach(chambre => console.log(chambre));
}

function getchambreBynumchambre(numchambre) {
 const chambre = chambre.find(chambre => chambre.numchambre === numchambre);
 console.log("chambre trouvé :", chambre);
 return chambre;
}



function updatechambre(typechambre, numchambre,prixparnuit,état) {
 const index = chambres.findIndex(chambre => chambre.numchambre === numchambre);
 if(index !== -1){
   chambres[index].typechambre= typechambre;
   chambres[index].prixparnuit= prixparnuit;
   chambres[index].état=état;
   console.log("Chambre mis a jour:",chambres[index]);
  }else{
   console.log("chambres non trouvé pour la mise a jour.");
  }
}


function deletechambre(numchambre) {
 const index = chambres.findIndex(chambre => chambre.numchambre === numchambre);
 if (index !== -1) {
   chambres.splice(index, 15);
   console.log("chambre avec numchambre ${numchambre} supprimé");
 }else{
  console.log("chambre non trouvé pour la suppression");
 }
}

function addréservation(idréservation,datedébut,datefin,statut) {
 const newréseravtion = {
  idréservation: idréservation,
  datedébut: datedébut,
  datefin: datefin,
  statut: statut,
 };
 réservation.push(newréseravtion);
 console.log("réservation ajouté :", newréservation);
}

function getAllréservation(){
 console.log("Liste des réservations :");
 réservation.forEach(réservation => console.log(réservation));
}

function getréservationByidréservation(idréservation) {
 const réservation = réservation.find(réservation => réservation.idréservation === idréservation);
 console.log("réservation trouvé :", réseravtion);
 return réseravtion;
}

function updateréservation(idréservation,datedébut,datefin,statut) {
 const index = réservation.findIndex(réseravtion => réseravtion.idréservation === idréservation);
 if(index !== -1) {
  réseravtion[index].datedébut = datedébut;
  réseravtion[index].datefin = datefin;
  réseravtion[index].statut =  statut;
  console.log("réservation mis a jour:",réservation[index]);
 }else{
  console.log("réseravtion non trouvé pour la mise a jour.");
 }
}

function deleteRéseravtion(idréservation) {
  const index = réseravtion.findIndex(réseravtion => réseravtion.idréservation === id.réservation); 
  if (index !== -1) {
    réseravtion.splice(index, 1);
    console.log(`réservation avec idréservation ${id} supprimé.`);
  } else {
    console.log("réservation non trouvé pour la suppression.");
  }
}
function addEmployee(idEmlpoyee,nom,poste,salaire,telephone){
  const newEmployee= {
    idEmlpoyee:idEmlpoyee,
    nom:nom,
    poste:poste,
    salaire:salaire,
    telephone:telephone,
  };
  Employe.push(newEmployee);
  console.log("Employe ajoutee",newEmployee);
}
function getAllemployee(){
  console.log("liste des employes",newEmployee);
}
function getEmployeeByidEmployee(idEmployee){
  const employe = Employe.find(Employe=>Employe.idEmlpoyee===idEmployee);
  console.log("Employe Trouvee",Employe)
}
function updateEmployee(idEmployee,nom,poste,salaire,telephone){
  const index = employe.findIndex(employe =>employe.idEmlpoyee === idEmployee);
  if(index !== -1){
    employe[index].idEmlpoyee= idEmployee;
    employe[index].nom=nom;
    employe[index].poste=poste;
    employe[index].salaire=salaire;
    employe[index].telephone=telephone;
    console.log("employe mis a jour :",employe[index]);
  } else {
    console.log("employe non trouvee");
  }
}
function deleteEmployee(idEmlpoyee){
  const index = Employe.findIndex(Employe=>Employe.idEmployee ===idEmlpoyee.Employe);
  if(index!== -1){
    Employe.splice(index,1);
    console.log(`employee avec idemployee  ${id} supprimé.`);
  } else {
    console.log("employee non trouvé pour la suppression .");
  }
}
   

function addFacture(idFacture,reservationld,montantTotal,datePaiement,modePaiement){
  const newFacture= {
    idFacture:idFacture,
    reservationld:reservationld,
    montantTotal:montantTotal,
    datePaiement:datePaiement,
    modePaiement:modePaiement,
  };
  Employe.push(newFacture);
  console.log("Facture ajoutee",newFacture);
}
function getAllFacture(){
  console.log("liste des Facture",newFacture);
}
function getEmployeeByidFacture(idFacture){
  const employe = Facture.find(Facture=>Facture.idFacture===idFacture);
  console.log("Facture Trouvee",Facture);
}
function updateFacture(idFacture,reservationld,montantTotal,datePaiement,modePaiement){
  const index = Facture.findIndex(Facture =>Facture.idFacture === idFacture);
  if(index !== -1){
    employe[index].idFacture= idFacture;
    employe[index].reservationld=reservationld;
    employe[index].montantTotal=montantTotal;
    employe[index].datePaiement=datePaiement;
    employe[index].modePaiement=modePaiement;
    console.log("employe mis a jour :",Facture[index]);
  } else {
    console.log("employe non trouvee");
  }
}
function deleteEmployee(idFacture){
  const index = Facture.findIndex(Facture=>Facture.idFacture ===idFacture.Facture);
  if(index!== -1){
    Employe.splice(index,1);
    console.log(`Facture avec idFacture  ${id} supprimé.`);
  } else {
    console.log("Facture non trouvé pour la suppression .");
  }
}







