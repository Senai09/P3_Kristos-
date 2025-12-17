import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import javascriptLogo from './assets/JavaScript-logo.png'
import sunny from './assets/sun.png'
import cloudy from './assets/cloudy.png'
import rainy from './assets/rain.png'

import Card from './components/Card/Card.jsx';
import {GetData} from './GetData/GetData.jsx'

import Vacation from "./Vacation/vacation.jsx";


import './App.css'


import WeatherCard from "./WeatherCard/WeatherCard.jsx";

const cards = [
  {
    logo: reactLogo,
    title: "React",
    link: "https://react.dev",
    description: "UI library for building component-based apps."
  },
  {
    logo: viteLogo,
    title: "Vite",
    link: "https://vitejs.dev",
    description: "Next-gen dev server and build tool."
  },
  {
    logo: javascriptLogo,
    title: "Java Script",
    link: "https://www.w3schools.com/js/",
    description: "Reference docs for  JavaScript."
  }
];

 const weatherCards = [
  {
    location: "Frankfurt",
    icon: sunny,
    today: "27°C",
    condition: "Sunny",
    days: { today: "27°/13°", wednesday: "26°/14°", thursday: "25°/13°" },
  },
  {
    location: "Berlin",
    icon: cloudy,
    today: "18°C",
    condition: "Cloudy",
    days: { today: "18°/9°", wednesday: "17°/8°", thursday: "16°/7°" },
  },
  {
    location: "Heidelberg",
    icon: rainy,
    today: "12°C",
    condition: "Rainy",
    days: { today: "12°/6°", wednesday: "13°/7°", thursday: "11°/5°" },
  },

    {
    location: "München",
    icon: sunny,
    today: "20°C",
    condition: "Sunny",
    days: { today: "20°/13°", wednesday: "21°/14°", thursday: "22°/13°" },
  },
];


function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="App">
      <section className="cards-grid">
        {cards.map((card) => (
          <Card
            key={card.title}
            logo={card.logo}
            title={card.title}
            link={card.link}
            description={card.description}
          />
        ))}
      </section>
      
      <section className="weather-row">
        {weatherCards.map((props) => (
          <WeatherCard key={props.location} {...props} />
        ))}
      </section>  

      <div>
        <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      {/* Render GetData */}
      <GetData />

      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <Vacation />
    </div>
  )
}

export default App