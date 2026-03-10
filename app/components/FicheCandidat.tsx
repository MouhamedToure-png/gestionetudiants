"use client";

import { useState } from "react";

interface Candidat {
  nom: string;
  prenom: string;
  adresse: string;
  age: string;
  niveauEtude: string;
}

const niveauxEtude = [
  "Bac",
  "Bac+1",
  "Bac+2",
  "Bac+3 (Licence)",
  "Bac+4",
  "Bac+5 (Master)",
  "Bac+8 (Doctorat)",
  "Autre",
];

export default function FicheCandidat() {
  const [formData, setFormData] = useState<Candidat>({
    nom: "",
    prenom: "",
    adresse: "",
    age: "",
    niveauEtude: "",
  });

  const [candidat, setCandidat] = useState<Candidat | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleValider = (e: React.FormEvent) => {
    e.preventDefault();
    setCandidat({ ...formData });
  };

  const handleAnnuler = () => {
    setFormData({ nom: "", prenom: "", adresse: "", age: "", niveauEtude: "" });
    setCandidat(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-8">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6 border-b pb-4">
          Fiche Candidat
        </h1>

        {!candidat ? (
          <form onSubmit={handleValider} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-semibold text-gray-700" htmlFor="nom">
                Nom
              </label>
              <input
                id="nom"
                name="nom"
                type="text"
                required
                value={formData.nom}
                onChange={handleChange}
                placeholder="Votre nom"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-semibold text-gray-700" htmlFor="prenom">
                Prénom
              </label>
              <input
                id="prenom"
                name="prenom"
                type="text"
                required
                value={formData.prenom}
                onChange={handleChange}
                placeholder="Votre prénom"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-semibold text-gray-700" htmlFor="adresse">
                Adresse
              </label>
              <input
                id="adresse"
                name="adresse"
                type="text"
                required
                value={formData.adresse}
                onChange={handleChange}
                placeholder="Votre adresse"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-semibold text-gray-700" htmlFor="age">
                Âge
              </label>
              <input
                id="age"
                name="age"
                type="number"
                required
                min={16}
                max={80}
                value={formData.age}
                onChange={handleChange}
                placeholder="Votre âge"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                className="font-semibold text-gray-700"
                htmlFor="niveauEtude"
              >
                Niveau d&apos;étude
              </label>
              <select
                id="niveauEtude"
                name="niveauEtude"
                required
                value={formData.niveauEtude}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
              >
                <option value="">-- Sélectionner --</option>
                {niveauxEtude.map((niveau) => (
                  <option key={niveau} value={niveau}>
                    {niveau}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-4 mt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors"
              >
                Valider
              </button>
              <button
                type="button"
                onClick={handleAnnuler}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 rounded-lg transition-colors"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-green-600 text-center mb-2">
              Informations du candidat
            </h2>

            <div className="bg-gray-50 rounded-xl p-5 flex flex-col gap-3 border border-gray-200">
              <div className="flex justify-between">
                <span className="font-semibold text-gray-600">Nom :</span>
                <span className="text-gray-900">{candidat.nom}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-600">Prénom :</span>
                <span className="text-gray-900">{candidat.prenom}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-600">Adresse :</span>
                <span className="text-gray-900">{candidat.adresse}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-600">Âge :</span>
                <span className="text-gray-900">{candidat.age} ans</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-600">
                  Niveau d&apos;étude :
                </span>
                <span className="text-gray-900">{candidat.niveauEtude}</span>
              </div>
            </div>

            <button
              onClick={handleAnnuler}
              className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors"
            >
              Nouveau candidat
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
