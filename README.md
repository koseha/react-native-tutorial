# React Native Tutorial

React Native를 사용한 모바일 앱 개발 튜토리얼 프로젝트입니다.

## 프로젝트 구조

이 프로젝트는 Expo Router를 사용하여 구성된 React Native 앱입니다.

### 주요 기능

- **Expo Router**: 파일 기반 라우팅 시스템
- **Tab Navigation**: 하단 탭 네비게이션
- **Stack Navigation**: 스택 네비게이션 데모
- **Modal**: 모달 화면
- **Toast 알림**: 커스텀 토스트 컴포넌트

### 디렉토리 구조

```
app/
├── (tabs)/           # 탭 네비게이션
│   ├── index.tsx     # 홈 화면
│   ├── two.tsx       # 두 번째 탭
│   └── _layout.tsx   # 탭 레이아웃
├── stack-demo/       # 스택 네비게이션 데모
├── modal.tsx         # 모달 화면
└── _layout.tsx       # 루트 레이아웃

components/
├── CurrentToast.tsx  # 토스트 컴포넌트
└── Provider.tsx     # 컨텍스트 프로바이더
```

## 시작하기

### 필수 요구사항

- Node.js (v18 이상)
- npm 또는 yarn
- Expo CLI
- iOS Simulator (macOS) 또는 Android Studio

### 설치

```bash
# 의존성 설치
npm install
# 또는
yarn install

# iOS 의존성 설치 (macOS에서만)
cd ios && pod install && cd ..
```

### 실행

```bash
# 개발 서버 시작
npm start
# 또는
yarn start

# iOS 시뮬레이터에서 실행
npm run ios
# 또는
yarn ios

# Android 에뮬레이터에서 실행
npm run android
# 또는
yarn android
```

## 사용된 기술

- **React Native**: 크로스 플랫폼 모바일 앱 개발
- **Expo**: React Native 개발 플랫폼
- **Expo Router**: 파일 기반 라우팅
- **TypeScript**: 타입 안전성
- **Tamagui**: UI 컴포넌트 라이브러리

## 라이센스

MIT License
