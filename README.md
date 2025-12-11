# Weather App - 기상 예보 웹 애플리케이션

React 기반의 직관적이고 사용하기 쉬운 기상 예보 웹 애플리케이션입니다.

## 주요 기능

- 현재 날씨 정보 (기온, 풍속, 일출/일몰)
- 7일 주간 날씨 예보
- 24시간 시간별 상세 예보
- 위치 자동 감지
- 반응형 디자인 (모바일, 태블릿, 데스크톱 지원)

## 기술 스택

- **Frontend**: React 18+ with Vite
- **Weather API**: Open-Meteo (무료, API 키 불필요)
- **Geocoding API**: Nominatim (OpenStreetMap)
- **Styling**: CSS Modules

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 애플리케이션을 확인합니다.

**API 키 불필요!** Open-Meteo는 회원가입이나 API 키 없이 바로 사용할 수 있습니다.

### 3. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 프로젝트 구조

```
weather-app/
├── public/              # 정적 파일
├── src/
│   ├── components/      # React 컴포넌트
│   │   ├── CurrentWeather.jsx/css    # 현재 날씨
│   │   ├── HourlyForecast.jsx/css    # 시간별 예보
│   │   ├── DailyForecast.jsx/css     # 주간 예보
│   │   ├── Loading.jsx/css           # 로딩 상태
│   │   └── Error.jsx/css             # 에러 상태
│   ├── services/        # API 서비스
│   │   └── weatherService.js         # 날씨 API 호출
│   ├── hooks/           # 커스텀 훅
│   │   └── useWeather.js             # 날씨 데이터 관리
│   ├── utils/           # 유틸리티 함수
│   │   ├── formatters.js             # 데이터 포맷팅
│   │   └── geolocation.js            # 위치 감지
│   ├── constants/       # 상수
│   │   └── api.js                    # API 관련 상수
│   ├── App.jsx          # 메인 앱 컴포넌트
│   └── main.jsx         # 앱 진입점
└── package.json
```

## 사용 가능한 스크립트

- `npm run dev` - 개발 서버 실행
- `npm run build` - 프로덕션 빌드
- `npm run preview` - 빌드된 앱 미리보기
- `npm run lint` - ESLint로 코드 검사

## 사용된 API

### Open-Meteo
- **무료 무제한** 날씨 API
- API 키 불필요
- 정확하고 신뢰할 수 있는 데이터
- 문서: https://open-meteo.com/

### Nominatim (OpenStreetMap)
- 무료 지오코딩 서비스
- 좌표 → 도시명 변환
- 문서: https://nominatim.org/

## 특징

- **즉시 사용 가능**: API 키 발급이나 회원가입 없이 바로 실행
- **완전 무료**: 모든 API가 무료로 무제한 제공
- **실시간 데이터**: 실제 기상 데이터 제공
- **반응형 디자인**: 모든 기기에서 최적화된 UI

## 라이선스

MIT

## 참고 문서

- [PRD 문서](../weather-app-prd.md)
- [Open-Meteo API 문서](https://open-meteo.com/en/docs)
- [React 공식 문서](https://react.dev/)
