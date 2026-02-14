import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function LoginPage() {
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type?: string }>();
  const userType = type || "individual";

  const { setUser } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setLoading] = useState(false);

  const processLogin = (userEmail: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const name = userType === "business" ? "가게 사장님" : "김웨이팅";
      setUser({ name, email: userEmail, profileImage: null, type: userType as "individual" | "business" });
      if (userType === "business") router.replace("/(business)/home");
      else router.replace("/(individual)/home");
    }, 800);
  };

  const handleLogin = () => processLogin(email || "user@example.com");
  const handleSocial = (provider: string) => processLogin(`${provider.toLowerCase()}@example.com`);

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>←</Text>
      </Pressable>

      <View style={styles.header}>
        <Text style={styles.title}>환영합니다!</Text>
        <Text style={styles.subtitle}>
          {userType === "business" ? "기업" : "개인"} 서비스 이용을 위해 로그인해주세요.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>이메일</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="example@waitup.com"
          placeholderTextColor="#9ca3af"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={styles.label}>비밀번호</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="비밀번호를 입력해주세요"
          placeholderTextColor="#9ca3af"
          secureTextEntry
        />
        <Pressable style={[styles.loginBtn, isLoading && styles.disabled]} onPress={handleLogin} disabled={isLoading}>
          <Text style={styles.loginBtnText}>{isLoading ? "로그인 중..." : "로그인"}</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>아직 계정이 없으신가요? </Text>
        <Pressable onPress={() => router.push(`/signup?type=${userType}`)}>
          <Text style={styles.footerLink}>회원가입</Text>
        </Pressable>
      </View>

      <View style={styles.socialRow}>
        <View style={styles.divider} />
        <Text style={styles.socialLabel}>간편 로그인</Text>
        <View style={styles.divider} />
      </View>
      <View style={styles.socialBtns}>
        <Pressable style={[styles.socialBtn, { backgroundColor: "#FEE500" }]} onPress={() => handleSocial("Kakao")}>
          <Text style={styles.socialBtnText}>K</Text>
        </Pressable>
        <Pressable style={[styles.socialBtn, { backgroundColor: "#03C75A" }]} onPress={() => handleSocial("Naver")}>
          <Text style={[styles.socialBtnText, { color: "#fff" }]}>N</Text>
        </Pressable>
        <Pressable style={[styles.socialBtn, { backgroundColor: "#000" }]} onPress={() => handleSocial("Apple")}>
          <Text style={[styles.socialBtnText, { color: "#fff" }]}>A</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f7f0", padding: 24, paddingTop: 52 },
  backBtn: { position: "absolute", top: 52, left: 16, zIndex: 1, padding: 8 },
  backText: { fontSize: 24, color: "#4b5563" },
  header: { marginTop: 48, marginBottom: 40, alignItems: "center" },
  title: { fontSize: 28, fontWeight: "700", color: "#1d3557", marginBottom: 8 },
  subtitle: { color: "#6b7280" },
  form: { maxWidth: 400, width: "100%", alignSelf: "center", gap: 16 },
  label: { fontSize: 14, fontWeight: "500", color: "#374151", marginLeft: 4 },
  input: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#fff",
    fontSize: 16,
  },
  loginBtn: {
    height: 56,
    backgroundColor: "#ffc857",
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  disabled: { opacity: 0.6 },
  loginBtnText: { fontSize: 18, fontWeight: "500", color: "#000" },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 32, flexWrap: "wrap" },
  footerText: { color: "#6b7280", fontSize: 14 },
  footerLink: { color: "#1d3557", fontWeight: "700", fontSize: 14, textDecorationLine: "underline" },
  socialRow: { flexDirection: "row", alignItems: "center", marginTop: 48, gap: 16 },
  divider: { flex: 1, maxWidth: 80, height: 1, backgroundColor: "#d1d5db" },
  socialLabel: { color: "#9ca3af", fontSize: 12 },
  socialBtns: { flexDirection: "row", justifyContent: "center", gap: 16, marginTop: 24 },
  socialBtn: { width: 48, height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center" },
  socialBtnText: { fontSize: 12, fontWeight: "700", color: "#3c1e1e" },
});
