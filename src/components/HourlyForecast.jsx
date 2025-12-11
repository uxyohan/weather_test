import { formatTime, formatTemp, formatPrecipitation } from '../utils/formatters';
import { getWeatherIconUrl } from '../services/weatherService';
import './HourlyForecast.css';

function HourlyForecast({ hourly }) {
  if (!hourly || hourly.length === 0) {
    return null;
  }

  return (
    <div className="hourly-forecast">
      <h2>시간별 예보</h2>
      <div className="hourly-list">
        {hourly.map((hour, index) => (
          <div key={index} className="hour-item">
            <div className="hour-time">{formatTime(hour.time)}</div>
            <img
              src={getWeatherIconUrl(hour.icon)}
              alt={hour.description}
              className="hour-icon"
            />
            <div className="hour-temp">{formatTemp(hour.temp)}</div>
            <div className="hour-precipitation">{formatPrecipitation(hour.precipitation)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;
