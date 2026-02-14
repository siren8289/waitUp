import React from "react";
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function BusinessQueueListPage() {
  const router = useRouter();
  const { businessQueue, removeCustomer, updateCustomerStatus } = useApp();
  const avgWait = businessQueue.length > 0 ? Math.round(businessQueue.length * 5) : 0;

  const handleComplete = (id: number) => {
    Alert.alert("입장 완료", "입장 완료 처리하시겠습니까?", [
      { text: "취소", style: "cancel" },
      { text: "확인", onPress: () => removeCustomer(id) },
    ]);
  };

  const handleCancel = (id: number) => {
    Alert.alert("취소", "대기를 취소하시겠습니까?", [
      { text: "아니오", style: "cancel" },
      { text: "예", onPress: () => removeCustomer(id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>대기고객 목록</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statsCard}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{businessQueue.length}팀</Text>
            <Text style={styles.statLabel}>현재 대기</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{avgWait}분</Text>
            <Text style={styles.statLabel}>평균 대기시간</Text>
          </View>
        </View>
        {businessQueue.map((item) => (
          <View key={item.id} style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.rowName}>{item.name}</Text>
              <Text style={styles.rowMeta}>{item.partySize}명 · {item.type} · {item.time}</Text>
            </View>
            <View style={styles.rowActions}>
              <Pressable style={styles.completeBtn} onPress={() => handleComplete(item.id)}>
                <Text style={styles.completeBtnText}>입장</Text>
              </Pressable>
              <Pressable style={styles.cancelBtn} onPress={() => handleCancel(item.id)}>
                <Text style={styles.cancelBtnText}>취소</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f7f0", paddingTop: 48 },
  header: { flexDirection: "row", alignItems: "center", height: 44, paddingHorizontal: 8, marginBottom: 24 },
  backBtn: { padding: 8 },
  backText: { fontSize: 24, color: "#374151" },
  title: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "500" },
  content: { padding: 16, paddingBottom: 32 },
  statsCard: { flexDirection: "row", backgroundColor: "#fef8e7", borderRadius: 24, padding: 24, borderWidth: 1, borderColor: "#ffe08a", marginBottom: 24, alignItems: "center", justifyContent: "space-around" },
  stat: { alignItems: "center" },
  statValue: { fontSize: 28, fontWeight: "700" },
  statLabel: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  statDivider: { width: 1, height: 40, backgroundColor: "#d1d5db" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#fff", borderRadius: 16, padding: 16, marginBottom: 12 },
  rowLeft: { flex: 1 },
  rowName: { fontSize: 18, fontWeight: "500" },
  rowMeta: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  rowActions: { flexDirection: "row", gap: 8 },
  completeBtn: { backgroundColor: "#22c55e", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  completeBtnText: { color: "#fff", fontWeight: "500" },
  cancelBtn: { paddingHorizontal: 16, paddingVertical: 8 },
  cancelBtnText: { color: "#dc2626", fontWeight: "500" },
});
