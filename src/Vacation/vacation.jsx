import React, { useState } from "react";
import "./vacation.css";

/*
  IMAGES: Objekt mit den Bilddaten.
  - Schlüssel "winter" und "tropical" enthalten Titel und URL.
  - So lässt sich später über den Zustand (choice) das passende Bild auswählen.
*/
const IMAGES = {
  winter: {
    title: "Winter Wonderland",
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=2c9f2f2d7d9a6a8c7f6e3b2f9d6a1c3b"
  },
  tropical: {
    title: "Tropical Island",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=9f4a7b6d3e2c1b0a8d7c6e5f4a3b2c1d"
  }
};

/*
  Vacation-Komponente:
  - useState speichert, welche Auswahl aktiv ist ("winter" oder "tropical").
  - console.log hilft beim Debuggen (prüfen, ob Komponente gemountet wurde).
*/
export default function Vacation() {
  const [choice, setChoice] = useState("winter");
  console.log("Vacation mounted, current choice:", choice);

  return (
    <section className="vacation">
      {/* Titel der Sektion */}
      <h2 className="vacation__title">Wählen Ihren Traumurlaub</h2>

      {/* Steuerung: zwei Buttons (Pills) zum Umschalten
          - role="tablist" und aria-pressed verbessern die Zugänglichkeit */}
      <div className="vacation__controls" role="tablist" aria-label="Vacation choices">
        <button
          className={`pill ${choice === "winter" ? "pill--active" : ""}`}
          onClick={() => setChoice("winter")}            // Zustand auf "winter" setzen
          aria-pressed={choice === "winter"}             // Accessibility: zeigt aktiven Zustand
        >
          {IMAGES.winter.title}                        
        </button>

        <button
          className={`pill ${choice === "tropical" ? "pill--active" : ""}`}
          onClick={() => setChoice("tropical")}          // Zustand auf "tropical" setzen
          aria-pressed={choice === "tropical"}
        >
          {IMAGES.tropical.title}
        </button>
      </div>

      {/* Bild-Karte */}
      <div className="vacation__card">
        <img
          className="vacation__image"
          src={IMAGES[choice].src}                       // dynamische Bildquelle
          alt={IMAGES[choice].title}                    // beschreibender Alt-Text
          loading="lazy"                                // verzögertes Laden für Performance
        />
      </div>
    </section>
  );
}