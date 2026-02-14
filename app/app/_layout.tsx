import React from "react";
import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider } from "../context/AppContext";

/**
 * 루트 화면 순서
 * 1. index     - 진입 (스플래시/리다이렉트)
 * 2. login    - 로그인
 * 3. signup   - 회원가입
 * 4. (individual) - 개인 사용자 (홈/지도/줄서기/설정/마이페이지)
 * 5. (business)   - 사업자
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <View style={styles.root}>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: styles.screenContent,
              animation: "slide_from_right",
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
            <Stack.Screen name="signup" />
            <Stack.Screen name="(individual)" />
            <Stack.Screen name="(business)" />
          </Stack>
        </View>
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },
  screenContent: { flex: 1, backgroundColor: "#fff" },
});
