
import { useState } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard.jsx";
import StudentForm from "./components/StudentForm.jsx";

function App() {
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      nom: "Mokchaha",
      prenom: "Majd",
      mail: "majd.maraoja@gmail.com",
      telephone: "+216 28290482",
      filiere: "GLSI",
      anneeEtude: "2ème année",
      groupe: "GLSI2",
      ville: "Mahdia",
      studentImage: "/pl.jpg"
    },
    {
      id: 2,
      nom: "Pablo",
      prenom: "Ronaldinho",
      mail: "ron.maraoja@gmail.com",
      telephone: "+216 28450482",
      filiere: "GLSI",
      anneeEtude: "2ème année",
      groupe: "GLSI2",
      ville: "Mahdia",
      studentImage: "/ron.jpg"
    },
    {
      id: 3,
      nom: "Puto",
      prenom: "Neymarinho",
      mail: "ney.maraoja@gmail.com",
      telephone: "+216 22455682",
      filiere: "GLSI",
      anneeEtude: "2ème année",
      groupe: "GLSI2",
      ville: "Mahdia",
      studentImage: "/ney.jpg"
    }
  ]);

  const [filtre, setFiltre] = useState("Toutes");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now()
    };

    setEtudiants([...etudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    const nouvelleListe = etudiants.filter(function(etudiant) {
      return etudiant.id !== id;
    });

    setEtudiants(nouvelleListe);
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
  }

  function enregistrerModification(etudiantModifie) {
    const nouvelleListe = etudiants.map(function(etudiant) {
      if (etudiant.id === etudiantAModifier.id) {
        return {
          ...etudiantModifie,
          id: etudiant.id
        };
      }

      return etudiant;
    });

    setEtudiants(nouvelleListe);
    setEtudiantAModifier(null);
  }

  function annulerModification() {
    setEtudiantAModifier(null);
  }

  const etudiantsFiltres = etudiants.filter(function(etudiant) {
    if (filtre === "Toutes") {
      return true;
    }

    return etudiant.filiere === filtre;
  });

  return (
    <div className="app">

      <h1>Gestion des étudiants</h1>

      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={enregistrerModification}
        onAnnulerModification={annulerModification}
      />

      <div className="filtre">
        <h2>Filtrer par filière</h2>

        <select
          value={filtre}
          onChange={(e) => setFiltre(e.target.value)}
        >
          <option value="Toutes">Toutes les filières</option>
          <option value="GLSI">GLSI</option>
          <option value="LCS">LCS</option>
          <option value="LBC">LBC</option>
          <option value="LCE">LCE</option>
        </select>
      </div>

      <h2 className="titre-liste">Liste des étudiants</h2>

      <div className="container">

        {etudiantsFiltres.map(function(etudiant) {
          return (
            <StudentCard
              key={etudiant.id}
              etudiant={etudiant}
              supprimerEtudiant={supprimerEtudiant}
              modifierEtudiant={modifierEtudiant}
            />
          );
        })}

      </div>

    </div>
  );
}

export default App;
