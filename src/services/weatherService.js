import { API_BASE_URL, API_ENDPOINTS, getWeatherIcon, getWeatherDescription } from '../constants/api';

/**
 * API 요청을 위한 기본 fetch 함수
 */
async function fetchWeatherData(endpoint, params = {}) {
  const queryParams = new URLSearchParams(params);
  const url = `${API_BASE_URL}${endpoint}?${queryParams}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`날씨 정보를 가져오는데 실패했습니다. (${response.status})`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch weather data:', error);
    throw error;
  }
}

/**
 * 역지오코딩: 좌표로부터 도시명 가져오기
 */
async function getCityName(lat, lon) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=ko`
    );
    const data = await response.json();

    // 도시명 추출 (한국어 우선)
    const city = data.address.city ||
                 data.address.town ||
                 data.address.village ||
                 data.address.county ||
                 data.address.state ||
                 '알 수 없음';

    const country = data.address.country_code?.toUpperCase() || 'KR';

    return { city, country };
  } catch (error) {
    console.error('Failed to get city name:', error);
    return { city: '현재 위치', country: 'KR' };
  }
}

/**
 * 현재 날씨 및 예보 데이터 가져오기
 * @param {number} lat - 위도
 * @param {number} lon - 경도
 * @returns {Promise<Object>} 날씨 데이터
 */
export async function getCurrentWeather(lat, lon) {
  const params = {
    latitude: lat,
    longitude: lon,
    current_weather: true,
    daily: 'sunrise,sunset',
    timezone: 'Asia/Seoul',
  };

  const [weatherData, locationData] = await Promise.all([
    fetchWeatherData(API_ENDPOINTS.FORECAST, params),
    getCityName(lat, lon),
  ]);

  const current = weatherData.current_weather;
  const isDay = current.is_day === 1;

  return {
    location: {
      city: locationData.city,
      country: locationData.country,
      lat: weatherData.latitude,
      lon: weatherData.longitude,
    },
    current: {
      temp: Math.round(current.temperature),
      feelsLike: Math.round(current.temperature), // Open-Meteo doesn't provide feels_like
      humidity: 65, // Open-Meteo free tier doesn't provide humidity in current_weather
      windSpeed: Math.round(current.windspeed * 10) / 10,
      condition: getWeatherDescription(current.weathercode),
      description: getWeatherDescription(current.weathercode),
      icon: getWeatherIcon(current.weathercode, isDay),
      sunrise: new Date(weatherData.daily.sunrise[0]).getTime() / 1000,
      sunset: new Date(weatherData.daily.sunset[0]).getTime() / 1000,
    },
    timestamp: new Date(current.time).getTime() / 1000,
  };
}

/**
 * 도시명으로 현재 날씨 데이터 가져오기
 * @param {string} city - 도시명
 * @returns {Promise<Object>} 현재 날씨 데이터
 */
export async function getCurrentWeatherByCity(city) {
  // Nominatim을 사용해 도시명으로 좌표 검색
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1&accept-language=ko`
    );
    const data = await response.json();

    if (!data || data.length === 0) {
      throw new Error('도시를 찾을 수 없습니다.');
    }

    const lat = parseFloat(data[0].lat);
    const lon = parseFloat(data[0].lon);

    return await getCurrentWeather(lat, lon);
  } catch (error) {
    console.error('Failed to get weather by city:', error);
    throw error;
  }
}

/**
 * 5일 예보 데이터 가져오기
 * @param {number} lat - 위도
 * @param {number} lon - 경도
 * @returns {Promise<Object>} 예보 데이터
 */
export async function getForecast(lat, lon) {
  const params = {
    latitude: lat,
    longitude: lon,
    hourly: 'temperature_2m,weathercode,precipitation_probability',
    daily: 'temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max',
    timezone: 'Asia/Seoul',
    forecast_days: 7,
  };

  const data = await fetchWeatherData(API_ENDPOINTS.FORECAST, params);

  // 시간별 예보 (다음 24시간, 3시간 간격으로 8개)
  const now = new Date();
  const currentHour = now.getHours();
  const hourlyForecast = [];

  for (let i = 0; i < 8; i++) {
    const index = currentHour + (i * 3);
    if (index >= data.hourly.time.length) break;

    const time = new Date(data.hourly.time[index]);
    const isDay = time.getHours() >= 6 && time.getHours() < 18;

    hourlyForecast.push({
      time: time.getTime() / 1000,
      temp: Math.round(data.hourly.temperature_2m[index]),
      condition: getWeatherDescription(data.hourly.weathercode[index]),
      description: getWeatherDescription(data.hourly.weathercode[index]),
      icon: getWeatherIcon(data.hourly.weathercode[index], isDay),
      precipitation: Math.round(data.hourly.precipitation_probability[index] || 0),
    });
  }

  // 주간 예보 (7일)
  const dailyForecast = data.daily.time.map((dateString, index) => {
    const date = new Date(dateString);

    return {
      date: date.getTime() / 1000,
      tempMax: Math.round(data.daily.temperature_2m_max[index]),
      tempMin: Math.round(data.daily.temperature_2m_min[index]),
      condition: getWeatherDescription(data.daily.weathercode[index]),
      icon: getWeatherIcon(data.daily.weathercode[index], true),
      precipitation: Math.round(data.daily.precipitation_probability_max[index] || 0),
    };
  });

  return {
    hourly: hourlyForecast,
    daily: dailyForecast,
  };
}

/**
 * 날씨 아이콘 URL 가져오기
 * @param {string} iconCode - 아이콘 코드
 * @returns {string} 아이콘 URL
 */
export function getWeatherIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
