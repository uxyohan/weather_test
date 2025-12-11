// Open-Meteo API 상수
export const API_BASE_URL = 'https://api.open-meteo.com/v1';

// API 엔드포인트
export const API_ENDPOINTS = {
  FORECAST: '/forecast',
};

// WMO 날씨 코드를 아이콘 코드로 변환
export const WEATHER_CODE_TO_ICON = {
  0: { icon: '01d', iconNight: '01n', description: '맑음' }, // Clear sky
  1: { icon: '01d', iconNight: '01n', description: '대체로 맑음' }, // Mainly clear
  2: { icon: '02d', iconNight: '02n', description: '구름 조금' }, // Partly cloudy
  3: { icon: '03d', iconNight: '03n', description: '흐림' }, // Overcast
  45: { icon: '50d', iconNight: '50n', description: '안개' }, // Fog
  48: { icon: '50d', iconNight: '50n', description: '안개' }, // Depositing rime fog
  51: { icon: '09d', iconNight: '09n', description: '가벼운 이슬비' }, // Light drizzle
  53: { icon: '09d', iconNight: '09n', description: '이슬비' }, // Moderate drizzle
  55: { icon: '09d', iconNight: '09n', description: '강한 이슬비' }, // Dense drizzle
  61: { icon: '10d', iconNight: '10n', description: '약한 비' }, // Slight rain
  63: { icon: '10d', iconNight: '10n', description: '비' }, // Moderate rain
  65: { icon: '10d', iconNight: '10n', description: '강한 비' }, // Heavy rain
  71: { icon: '13d', iconNight: '13n', description: '약한 눈' }, // Slight snow
  73: { icon: '13d', iconNight: '13n', description: '눈' }, // Moderate snow
  75: { icon: '13d', iconNight: '13n', description: '강한 눈' }, // Heavy snow
  77: { icon: '13d', iconNight: '13n', description: '진눈깨비' }, // Snow grains
  80: { icon: '09d', iconNight: '09n', description: '약한 소나기' }, // Slight rain showers
  81: { icon: '09d', iconNight: '09n', description: '소나기' }, // Moderate rain showers
  82: { icon: '09d', iconNight: '09n', description: '강한 소나기' }, // Violent rain showers
  85: { icon: '13d', iconNight: '13n', description: '약한 눈' }, // Slight snow showers
  86: { icon: '13d', iconNight: '13n', description: '강한 눈' }, // Heavy snow showers
  95: { icon: '11d', iconNight: '11n', description: '뇌우' }, // Thunderstorm
  96: { icon: '11d', iconNight: '11n', description: '뇌우와 우박' }, // Thunderstorm with hail
  99: { icon: '11d', iconNight: '11n', description: '뇌우와 우박' }, // Thunderstorm with heavy hail
};

// 날씨 코드를 아이콘으로 변환하는 함수
export function getWeatherIcon(weatherCode, isDay = true) {
  const weatherInfo = WEATHER_CODE_TO_ICON[weatherCode] || WEATHER_CODE_TO_ICON[0];
  return isDay ? weatherInfo.icon : weatherInfo.iconNight;
}

// 날씨 코드를 설명으로 변환하는 함수
export function getWeatherDescription(weatherCode) {
  const weatherInfo = WEATHER_CODE_TO_ICON[weatherCode] || WEATHER_CODE_TO_ICON[0];
  return weatherInfo.description;
}
