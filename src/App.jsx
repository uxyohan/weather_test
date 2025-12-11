import { useWeather } from './hooks/useWeather';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import Loading from './components/Loading';
import Error from './components/Error';
import './App.css';

function App() {
  const { location, currentWeather, forecast, loading, error, refreshWeather } = useWeather();

  if (loading) {
    return (
      <div className="app">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <Error message={error} onRetry={refreshWeather} />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">날씨 예보</h1>
        <button className="refresh-button" onClick={refreshWeather} title="새로고침">
          🔄
        </button>
      </header>

      <main className="app-main">
        <CurrentWeather location={location} current={currentWeather} />
        {forecast && (
          <>
            <HourlyForecast hourly={forecast.hourly} />
            <DailyForecast daily={forecast.daily} />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by Open-Meteo</p>
      </footer>
    </div>
  );
}

export default App;
