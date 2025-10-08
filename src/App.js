import React from "react";

const produits = [
  { nom: "Machine à laver", image: "machine.jpg", prix: "29,99€/mois" },
  { nom: "Canapé", image: "canape.jpg", prix: "24,99€/mois" },
  { nom: "Lit double", image: "lit.jpg", prix: "34,99€/mois" },
  { nom: "Four encastrable", image: "four.jpg", prix: "19,99€/mois" }
];

const App = () => {
  return (
    <div className="p-8 font-sans">
      <h1 className="text-4xl font-bold text-center mb-8">Bienvenue sur Rentora</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {produits.map((p) => (
          <div key={p.nom} className="border rounded-lg shadow p-4">
            <img src={`/images/${p.image}`} alt={p.nom} className="w-full h-40 object-cover rounded mb-2" />
            <h2 className="text-xl font-semibold">{p.nom}</h2>
            <p className="text-gray-600">{p.prix}</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Louer</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;