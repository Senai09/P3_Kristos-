import { useEffect, useState } from "react";

export function GetData() {
  const [countryData, setCountryData] = useState(null);
  const [isNumberEven, setIsNumberEven] = useState(null); // State für gerade/ungerade

  useEffect(() => {
    // --- Zufallszahl erzeugen (z. B. 1–10)
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    console.log("Random number:", randomNumber);

    // --- prüfen, ob gerade oder ungerade
    const even = randomNumber % 2 === 0;
    setIsNumberEven(even);
  }, []); // läuft nur einmal beim Laden der Seite

  // --- Daten holen
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/name/germany")
      .then(response => response.json())
      .then(data => setCountryData(data))
      .catch(error => console.log("error country: ", error));
  }, []);

  if (!countryData) return <div>Loading...</div>;

  return (
    <div className="container">
      <div>
        <span>Country: </span>
        <span>{countryData[0].altSpellings.slice(1).join(", ")}</span>
      </div>
      <div>
        <span>Capital: </span>
        <span>{countryData[0].capital}</span>
      </div>
      <div>
        <span>Languages: </span>
        <span>{Object.values(countryData[0].languages).join(", ")}</span>
      </div>
      <div>
        <span>Flag: </span>
        <span>{countryData[0].flag}</span>
      </div>

      {/*  Anzeige beim Laden */}
      <div style={{ marginTop: "20px" }}>
        <h3>Zahlentest:</h3>
        {isNumberEven !== null && (
          <div>
            {isNumberEven ? "Your number is even" : "Your number is odd"}
          </div>
        )}
      </div>
    </div>
  );
}
