import { StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * 사업자 화면 순서
 * 1. home       - 대시보드
 * 2. queue-list - 대기 목록
 * 3. settings   - 설정
 */
export default function BusinessLayout() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { flex: 1, backgroundColor: "#fff" },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="home" />
        <Stack.Screen name="queue-list" />
        <Stack.Screen name="settings" />
      </Stack>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});
