
import { useState } from "react";

function StudentForm({
  onAjouterEtudiant,
  etudiantAModifier,
  onModifierEtudiant,
  onAnnulerModification
}) {

  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [mail, setMail] = useState(etudiantAModifier?.mail || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");

  const [erreurs, setErreurs] = useState({});

  function handlesubmit(e) {
    e.preventDefault();

    const nouvellesErreurs = {};

    if (nom.trim() === "") {
      nouvellesErreurs.nom = "Le nom est obligatoire";
    }

    if (prenom.trim() === "") {
      nouvellesErreurs.prenom = "Le prénom est obligatoire";
    }

    if (mail.trim() === "") {
      nouvellesErreurs.mail = "L'email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      nouvellesErreurs.mail = "Format email invalide";
    }

    if (telephone.trim() === "") {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire";
    }

    if (filiere === "") {
      nouvellesErreurs.filiere = "Choisissez une filière";
    }

    if (anneeEtude.trim() === "") {
      nouvellesErreurs.anneeEtude = "L'année d'étude est obligatoire";
    }

    if (groupe.trim() === "") {
      nouvellesErreurs.groupe = "Le groupe est obligatoire";
    }

    if (ville.trim() === "") {
      nouvellesErreurs.ville = "La ville est obligatoire";
    }

    setErreurs(nouvellesErreurs);

    if (Object.keys(nouvellesErreurs).length > 0) {
      return;
    }

    const nouvelEtudiant = {
      nom: nom,
      prenom: prenom,
      mail: mail,
      telephone: telephone,
      filiere: filiere,
      anneeEtude: anneeEtude,
      groupe: groupe,
      ville: ville,
      studentImage: etudiantAModifier?.studentImage || "/pl.jpg"
    };

    if (etudiantAModifier) {
      onModifierEtudiant(nouvelEtudiant);
    } else {
      onAjouterEtudiant(nouvelEtudiant);
    }

    setNom("");
    setPrenom("");
    setMail("");
    setTelephone("");
    setFiliere("");
    setAnneeEtude("");
    setGroupe("");
    setVille("");
    setErreurs({});
  }

  function reinitialiser() {
    setNom("");
    setPrenom("");
    setMail("");
    setTelephone("");
    setFiliere("");
    setAnneeEtude("");
    setGroupe("");
    setVille("");
    setErreurs({});

    if (etudiantAModifier) {
      onAnnulerModification();
    }
  }

  return (
    <form onSubmit={handlesubmit} noValidate>

      <label htmlFor="nom">Nom</label>
      <input
        type="text"
        id="nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Saisir votre nom"
      />
      {erreurs.nom && <p>{erreurs.nom}</p>}

      <br /><br />

      <label htmlFor="prenom">Prénom</label>
      <input
        type="text"
        id="prenom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
        placeholder="Saisir votre prénom"
      />
      {erreurs.prenom && <p>{erreurs.prenom}</p>}

      <br /><br />

      <label htmlFor="mail">Email</label>
      <input
        type="email"
        id="mail"
        value={mail}
        onChange={(e) => setMail(e.target.value)}
        placeholder="Saisir votre email"
      />
      {erreurs.mail && <p>{erreurs.mail}</p>}

      <br /><br />

      <label htmlFor="telephone">Téléphone</label>
      <input
        type="text"
        id="telephone"
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
        placeholder="Saisir votre téléphone"
      />
      {erreurs.telephone && <p>{erreurs.telephone}</p>}

      <br /><br />

      <label htmlFor="filiere">Filière</label>
      <select
        id="filiere"
        value={filiere}
        onChange={(e) => setFiliere(e.target.value)}
      >
        <option value="">Choisir une filière</option>
        <option value="GLSI">GLSI</option>
        <option value="LCS">LCS</option>
        <option value="LBC">LBC</option>
        <option value="LCE">LCE</option>
      </select>
      {erreurs.filiere && <p>{erreurs.filiere}</p>}

      <br /><br />

      <label htmlFor="anneeEtude">Année d'étude</label>
      <input
        type="text"
        id="anneeEtude"
        value={anneeEtude}
        onChange={(e) => setAnneeEtude(e.target.value)}
        placeholder="Exemple : 2ème année"
      />
      {erreurs.anneeEtude && <p>{erreurs.anneeEtude}</p>}

      <br /><br />

      <label htmlFor="groupe">Groupe</label>
      <input
        type="text"
        id="groupe"
        value={groupe}
        onChange={(e) => setGroupe(e.target.value)}
        placeholder="Saisir votre groupe"
      />
      {erreurs.groupe && <p>{erreurs.groupe}</p>}

      <br /><br />

      <label htmlFor="ville">Ville</label>
      <input
        type="text"
        id="ville"
        value={ville}
        onChange={(e) => setVille(e.target.value)}
        placeholder="Saisir votre ville"
      />
      {erreurs.ville && <p>{erreurs.ville}</p>}

      <br /><br />

      <button type="submit">
        {etudiantAModifier ? "Enregistrer modification" : "Ajouter"}
      </button>

      <button type="button" onClick={reinitialiser}>
        {etudiantAModifier ? "Annuler" : "Réinitialisation"}
      </button>

    </form>
  );
}

export default StudentForm;
