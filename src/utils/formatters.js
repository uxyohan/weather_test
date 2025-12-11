/**
 * Unix 타임스탬프를 시간 문자열로 변환
 * @param {number} timestamp - Unix 타임스탬프
 * @returns {string} 포맷된 시간 (예: "오후 2시")
 */
export function formatTime(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('ko-KR', {
    hour: 'numeric',
    hour12: true,
  });
}

/**
 * Unix 타임스탬프를 요일 문자열로 변환
 * @param {number} timestamp - Unix 타임스탬프
 * @returns {string} 요일 (예: "월")
 */
export function formatDay(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('ko-KR', {
    weekday: 'short',
  });
}

/**
 * Unix 타임스탬프를 날짜 문자열로 변환
 * @param {number} timestamp - Unix 타임스탬프
 * @returns {string} 포맷된 날짜 (예: "12월 11일")
 */
export function formatDate(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
  });
}

/**
 * 온도를 포맷팅
 * @param {number} temp - 온도
 * @returns {string} 포맷된 온도 (예: "23°")
 */
export function formatTemp(temp) {
  return `${Math.round(temp)}°`;
}

/**
 * 강수 확률을 포맷팅
 * @param {number} precipitation - 강수 확률 (0-100)
 * @returns {string} 포맷된 강수 확률 (예: "30%")
 */
export function formatPrecipitation(precipitation) {
  return `${Math.round(precipitation)}%`;
}

/**
 * 풍속을 포맷팅
 * @param {number} windSpeed - 풍속 (m/s)
 * @returns {string} 포맷된 풍속 (예: "2.5 m/s")
 */
export function formatWindSpeed(windSpeed) {
  return `${windSpeed.toFixed(1)} m/s`;
}

/**
 * 습도를 포맷팅
 * @param {number} humidity - 습도 (0-100)
 * @returns {string} 포맷된 습도 (예: "45%")
 */
export function formatHumidity(humidity) {
  return `${humidity}%`;
}
