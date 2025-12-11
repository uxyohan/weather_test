import { useState, useEffect } from 'react';
import { getCurrentWeather, getForecast } from '../services/weatherService';
import { getCurrentPosition } from '../utils/geolocation';

/**
 * 날씨 데이터를 관리하는 커스텀 훅
 */
export function useWeather() {
  const [location, setLocation] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 위치 정보로 날씨 데이터 가져오기
  const fetchWeatherData = async (lat, lon) => {
    try {
      setLoading(true);
      setError(null);

      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
      ]);

      setLocation(weatherData.location);
      setCurrentWeather(weatherData.current);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message || '날씨 정보를 가져오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // 현재 위치의 날씨 가져오기
  const fetchWeatherByCurrentLocation = async () => {
    try {
      setLoading(true);
      setError(null);

      const position = await getCurrentPosition();
      await fetchWeatherData(position.lat, position.lon);
    } catch (err) {
      setError(err.message || '위치 정보를 가져오는데 실패했습니다.');
      setLoading(false);
    }
  };

  // 컴포넌트 마운트 시 현재 위치의 날씨 가져오기
  useEffect(() => {
    fetchWeatherByCurrentLocation();
  }, []);

  return {
    location,
    currentWeather,
    forecast,
    loading,
    error,
    refreshWeather: fetchWeatherByCurrentLocation,
    fetchWeatherData,
  };
}
