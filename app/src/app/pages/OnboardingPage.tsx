import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export function OnboardingPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={styles.topBlock}>
        <View style={styles.illustrationWrap}>
          <View style={styles.illustrationPlaceholder} />
        </View>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.title}>WaitUp</Text>
          <Text style={styles.subtitle}>Manage waiting without standing in line.</Text>
        </View>
      </View>

      <View style={styles.buttonsBlock}>
        <Pressable
          style={({ pressed }) => [styles.button, styles.primary, pressed && styles.pressed]}
          onPress={() => router.push("/login?type=individual")}
        >
          <Text style={styles.buttonTextPrimary}>개인 로그인</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.button, styles.secondary, pressed && styles.pressed]}
          onPress={() => router.push("/login?type=business")}
        >
          <Text style={styles.buttonTextSecondary}>기업 로그인</Text>
        </Pressable>
        <View style={styles.signupBlock}>
          <Text style={styles.signupQuestion}>아직 계정이 없으신가요?</Text>
          <View style={styles.signupLinks}>
            <Pressable onPress={() => router.push("/signup?type=individual")}>
              <Text style={styles.signupLink}>개인 회원가입</Text>
            </Pressable>
            <View style={styles.signupDivider} />
            <Pressable onPress={() => router.push("/signup?type=business")}>
              <Text style={styles.signupLink}>기업 회원가입</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#faf9f7",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
    justifyContent: "space-between",
  },
  topBlock: { alignItems: "center", gap: 24, flex: 1 },
  illustrationWrap: {
    width: 280,
    height: 260,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#e8e6e3",
  },
  illustrationPlaceholder: { width: "100%", height: "100%", backgroundColor: "#e8e6e3" },
  dots: { flexDirection: "row", alignItems: "center", gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#d1d5db" },
  dotActive: { width: 20, height: 6, borderRadius: 3, backgroundColor: "#1e3a5f" },
  textBlock: { alignItems: "center", gap: 12, maxWidth: 340 },
  title: { fontSize: 34, fontWeight: "700", color: "#1e3a5f", letterSpacing: -0.5 },
  subtitle: { fontSize: 17, fontWeight: "400", color: "#6b7280", textAlign: "center", lineHeight: 24 },
  buttonsBlock: { gap: 14, width: "100%", alignItems: "center", marginTop: "auto" },
  button: { height: 56, borderRadius: 28, justifyContent: "center", alignItems: "center", width: "100%" },
  primary: { backgroundColor: "#ffc857" },
  secondary: { backgroundColor: "#fef9e7", borderWidth: 1.5, borderColor: "#ffc857" },
  pressed: { opacity: 0.9 },
  buttonTextPrimary: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },
  buttonTextSecondary: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },
  signupBlock: { alignItems: "center", gap: 10, marginTop: 20 },
  signupQuestion: { fontSize: 14, color: "#6b7280" },
  signupLinks: { flexDirection: "row", alignItems: "center", gap: 16 },
  signupLink: { fontSize: 14, fontWeight: "600", color: "#1e3a5f", paddingVertical: 8, paddingHorizontal: 8 },
  signupDivider: { width: 1, height: 14, backgroundColor: "#d1d5db" },
});
