# 라우트 ↔ 페이지 매핑 (Expo Router root: `./app`)

| URL/경로 | 라우트 파일 | 페이지 컴포넌트 |
|----------|-------------|-----------------|
| `/` | `app/index.tsx` | OnboardingPage |
| `/login` | `app/login.tsx` | LoginPage |
| `/signup` | `app/signup.tsx` | SignupPage |
| `/(individual)/home` | `app/(individual)/home.tsx` | IndividualHomePage |
| `/(individual)/map` | `app/(individual)/map.tsx` | IndividualMapPage |
| `/(individual)/store/[id]` | `app/(individual)/store/[id].tsx` | StoreDetailPage |
| `/(individual)/reservation/[id]` | `app/(individual)/reservation/[id].tsx` | ReservationPage |
| `/(individual)/queue` | `app/(individual)/queue.tsx` | QueueStatusPage |
| `/(individual)/settings` | `app/(individual)/settings.tsx` | SettingsPage |
| `/(individual)/mypage` | `app/(individual)/mypage.tsx` | MyPage |
| `/(business)/home` | `app/(business)/home.tsx` | BusinessHomePage |
| `/(business)/queue-list` | `app/(business)/queue-list.tsx` | BusinessQueueListPage |
| `/(business)/settings` | `app/(business)/settings.tsx` | BusinessSettingsPage |

네비게이션 예: `router.push("/(individual)/home")`, `router.replace("/(business)/queue-list")`
