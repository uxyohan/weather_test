import { formatTemp, formatWindSpeed, formatHumidity, formatTime } from '../utils/formatters';
import { getWeatherIconUrl } from '../services/weatherService';
import './CurrentWeather.css';

function CurrentWeather({ location, current }) {
  if (!location || !current) {
    return null;
  }

  return (
    <div className="current-weather">
      <div className="location">
        <h1>{location.city}, {location.country}</h1>
      </div>

      <div className="weather-main">
        <img
          src={getWeatherIconUrl(current.icon)}
          alt={current.description}
          className="weather-icon"
        />
        <div className="temperature">{formatTemp(current.temp)}</div>
        <div className="condition">{current.description}</div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="label">체감온도</span>
          <span className="value">{formatTemp(current.feelsLike)}</span>
        </div>
        <div className="detail-item">
          <span className="label">습도</span>
          <span className="value">{formatHumidity(current.humidity)}</span>
        </div>
        <div className="detail-item">
          <span className="label">풍속</span>
          <span className="value">{formatWindSpeed(current.windSpeed)}</span>
        </div>
      </div>

      <div className="sun-times">
        <div className="sun-item">
          <span className="label">일출</span>
          <span className="value">{formatTime(current.sunrise)}</span>
        </div>
        <div className="sun-item">
          <span className="label">일몰</span>
          <span className="value">{formatTime(current.sunset)}</span>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
