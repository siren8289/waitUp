import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";

export function SignupPage() {
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type?: string }>();
  const userType = type || "individual";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setLoading] = useState(false);

  const handleSignup = () => {
    if (password !== confirmPassword) {
      Alert.alert("오류", "비밀번호가 일치하지 않습니다.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert("완료", "회원가입이 완료되었습니다! 로그인해주세요.", [
        { text: "확인", onPress: () => router.replace(`/login?type=${userType}`) },
      ]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>←</Text>
      </Pressable>

      <View style={styles.header}>
        <Text style={styles.title}>회원가입</Text>
        <Text style={styles.subtitle}>
          {userType === "business" ? "기업" : "개인"} 계정을 생성합니다.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>이름</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="홍길동" placeholderTextColor="#9ca3af" />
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
          placeholder="비밀번호 (8자 이상)"
          placeholderTextColor="#9ca3af"
          secureTextEntry
        />
        <Text style={styles.label}>비밀번호 확인</Text>
        <TextInput
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="비밀번호를 다시 입력해주세요"
          placeholderTextColor="#9ca3af"
          secureTextEntry
        />
        <Pressable style={[styles.submitBtn, isLoading && styles.disabled]} onPress={handleSignup} disabled={isLoading}>
          <Text style={styles.submitBtnText}>{isLoading ? "가입 중..." : "가입하기"}</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>이미 계정이 있으신가요? </Text>
        <Pressable onPress={() => router.push(`/login?type=${userType}`)}>
          <Text style={styles.footerLink}>로그인</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f7f0", padding: 24, paddingTop: 52, paddingBottom: 40 },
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
  submitBtn: {
    height: 56,
    backgroundColor: "#1d3557",
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  disabled: { opacity: 0.6 },
  submitBtnText: { fontSize: 18, fontWeight: "500", color: "#fff" },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 32, flexWrap: "wrap" },
  footerText: { color: "#6b7280", fontSize: 14 },
  footerLink: { color: "#1d3557", fontWeight: "700", fontSize: 14, textDecorationLine: "underline" },
});
