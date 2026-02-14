# Expo 프로젝트 (WaitUp)

## 1) package.json 위치

- **Expo 앱**: `app/package.json` (이 폴더 = Expo 프로젝트 루트)
- 워크스페이스 루트(`waitUp_expo`)에는 다른 패키지(web, backend 등)가 있을 수 있음.

## 2) 메인 스택

- **Expo Router(모바일)** 가 메인. 웹(Vite/ReactDOM)은 `app/` 안에 일부 파일만 남아 있을 수 있고, **엔트리는 Expo만** 사용 (`main: "expo-router/entry"`, `app/app/_layout.tsx` 등).

## 3) "Cannot find module …" / TS 에러 줄이기

- **의존성 설치** (이 폴더에서):
  ```bash
  cd app
  npm install
  npx expo install expo-router react-native-safe-area-context expo-status-bar
  ```
- **VSCode에서 이 폴더(`app`)만 열기**:  
  `File → Open Folder…` → `app` 선택.  
  그러면 TS가 `app/node_modules`와 `app/tsconfig.json`을 쓰므로 모듈/타입 에러가 사라짐.
- 그래도 에러면: **Command Palette → "TypeScript: Restart TS server"** 또는 VSCode 재시작.

## 4) Expo Router 구조

- 라우트: `app/app/` (`_layout.tsx`, `index.tsx`, `login.tsx`, `(individual)/`, `(business)/` 등)
- 페이지 컴포넌트: `app/src/app/pages/`
- Context: `app/context/AppContext.tsx`

## 5) 실행

```bash
cd app
npm start
# 또는
npx expo start
```
