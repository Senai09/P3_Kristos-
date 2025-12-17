import './WeatherCard.css'

export default function WeatherCard({ location, icon, today, days, condition }) {
  return (
<div className="weather-card" role="region" aria-label={'Weather for' + location}>

    <h3 className="location">{location}</h3>

      <img
        src={icon}
        className="card-logo"
        loading="lazy"
      />

      <div className="today">
        <h1 className="temp">{today}</h1>
        <h2 className="cond">{condition}</h2>
      </div>

      <div className="forecast">
        <div className="forecast-row">
          <span className="day">Today</span>
          <span className="value">{days.today}</span>
        </div>
        <div className="forecast-row">
          <span className="day">Wednesday</span>
          <span className="value">{days.wednesday}</span>
        </div>
        <div className="forecast-row">
          <span className="day">Thursday</span>
          <span className="value">{days.thursday}</span>
        </div>
      </div>

      <button type="button" className="more-btn">More</button>
    </div>
  )
}
