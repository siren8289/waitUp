import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";

export function BusinessSettingsPage() {
  const router = useRouter();
  const [storeName, setStoreName] = useState("마이 매장");
  const [phone, setPhone] = useState("010-1234-5678");
  const [desc, setDesc] = useState("매장 소개를 입력해주세요.");

  const handleSave = () => {
    Alert.alert("저장", "매장 정보가 저장되었습니다.", [{ text: "확인", onPress: () => router.replace("/(business)/home") }]);
  };

  const handleLogout = () => {
    Alert.alert("로그아웃", "로그아웃되었습니다.", [{ text: "확인", onPress: () => router.replace("/") }]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>매장 관리</Text>
        <Pressable onPress={handleSave}>
          <Text style={styles.saveText}>저장</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>매장명</Text>
        <TextInput style={styles.input} value={storeName} onChangeText={setStoreName} />
        <Text style={styles.label}>전화번호</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Text style={styles.label}>소개</Text>
        <TextInput style={[styles.input, styles.textArea]} value={desc} onChangeText={setDesc} multiline numberOfLines={4} />
        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutBtnText}>로그아웃</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f7f0", paddingTop: 48 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, marginBottom: 24 },
  backBtn: { padding: 8 },
  backText: { fontSize: 24, color: "#374151" },
  title: { fontSize: 18, fontWeight: "500" },
  saveText: { color: "#1d3557", fontWeight: "500", fontSize: 14 },
  content: { padding: 16, paddingBottom: 32 },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 8, marginTop: 16 },
  input: { height: 48, backgroundColor: "#fff", borderRadius: 12, paddingHorizontal: 16, fontSize: 16, borderWidth: 1, borderColor: "#e5e7eb" },
  textArea: { height: 100, paddingTop: 12 },
  logoutBtn: { marginTop: 32, height: 48, justifyContent: "center", alignItems: "center" },
  logoutBtnText: { color: "#dc2626", fontWeight: "500" },
});
