import { StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * 개인 사용자 화면 순서 (하단 탭 순서와 동일)
 * 1. home   - 홈
 * 2. map    - 지도/검색
 * 3. queue  - 줄서기/캘린더
 * 4. settings - 설정
 * 5. mypage - 마이페이지
 * 6. store/[id] - 매장 상세 (푸시)
 * 7. reservation/[id] - 예약하기 (푸시)
 */
export default function IndividualLayout() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { flex: 1, backgroundColor: "#fff" },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="home" options={{ title: "홈" }} />
        <Stack.Screen name="map" options={{ title: "지도" }} />
        <Stack.Screen name="queue" options={{ title: "줄서기" }} />
        <Stack.Screen name="settings" options={{ title: "설정" }} />
        <Stack.Screen name="mypage" options={{ title: "마이페이지" }} />
        <Stack.Screen name="store/[id]" options={{ title: "매장 상세" }} />
        <Stack.Screen name="reservation/[id]" options={{ title: "예약하기" }} />
      </Stack>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});
