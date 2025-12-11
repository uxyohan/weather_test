import { formatDay, formatTemp, formatPrecipitation } from '../utils/formatters';
import { getWeatherIconUrl } from '../services/weatherService';
import './DailyForecast.css';

function DailyForecast({ daily }) {
  if (!daily || daily.length === 0) {
    return null;
  }

  return (
    <div className="daily-forecast">
      <h2>주간 예보</h2>
      <div className="daily-list">
        {daily.map((day, index) => (
          <div key={index} className="day-item">
            <div className="day-name">{formatDay(day.date)}</div>
            <img
              src={getWeatherIconUrl(day.icon)}
              alt={day.condition}
              className="day-icon"
            />
            <div className="day-temps">
              <span className="temp-max">{formatTemp(day.tempMax)}</span>
              <span className="temp-min">{formatTemp(day.tempMin)}</span>
            </div>
            <div className="day-precipitation">{formatPrecipitation(day.precipitation)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyForecast;
