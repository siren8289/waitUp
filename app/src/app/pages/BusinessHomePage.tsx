import React from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function BusinessHomePage() {
  const { businessQueue, businessStats, addCustomer } = useApp();
  const router = useRouter();

  const handleAddCustomer = () => {
    const names = ["김철수", "이영희", "박지민", "최유나", "정민수"];
    const name = names[Math.floor(Math.random() * names.length)];
    const partySize = Math.floor(Math.random() * 4) + 1;
    addCustomer({
      name,
      partySize,
      type: "줄서기",
      time: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
      notes: "현장 등록",
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>WAITUP Biz</Text>
        <Pressable onPress={() => router.push("/(business)/settings")} style={styles.settingsBtn}>
          <Text style={styles.settingsText}>⚙ 설정</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>실시간 대기 현황</Text>
            <Pressable onPress={() => router.push("/(business)/queue-list")}>
              <Text style={styles.moreLink}>더보기 →</Text>
            </Pressable>
          </View>
          {businessQueue.slice(0, 4).map((item) => (
            <View key={item.id} style={styles.queueRow}>
              <Text style={styles.queueName}>{item.name}</Text>
              <Text style={styles.queueMeta}>{item.partySize}명 · {item.type}</Text>
              <Text style={styles.queueTime}>{item.time}</Text>
            </View>
          ))}
          {businessQueue.length === 0 && (
            <Text style={styles.emptyText}>대기 중인 고객이 없습니다.</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>대기 동향 분석</Text>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>오늘 평균</Text>
              <Text style={styles.statValue}>{businessStats.todayAverage}</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>어제 대비</Text>
              <Text style={styles.statValue}>{businessStats.yesterdayComparison}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.fabWrap}>
        <Pressable style={styles.fab} onPress={handleAddCustomer}>
          <Text style={styles.fabIcon}>➕</Text>
          <Text style={styles.fabText}>고객 등록</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16, paddingTop: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", height: 44, marginBottom: 16 },
  logo: { fontSize: 20, fontWeight: "700", color: "#1d3557" },
  settingsBtn: { padding: 8 },
  settingsText: { fontSize: 14, color: "#4b5563" },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 100, gap: 24 },
  card: { backgroundColor: "#fef8e7", borderRadius: 24, padding: 20, borderWidth: 1, borderColor: "#ffe08a" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  cardTitle: { fontSize: 20, fontWeight: "500" },
  moreLink: { fontSize: 14, color: "#6b7280" },
  queueRow: { flexDirection: "row", alignItems: "center", backgroundColor: "rgba(233,241,229,0.5)", borderRadius: 16, padding: 16, marginBottom: 8 },
  queueName: { flex: 1, fontSize: 18, fontWeight: "500" },
  queueMeta: { fontSize: 14, color: "#6b7280", marginRight: 8 },
  queueTime: { fontSize: 14, color: "#6b7280" },
  emptyText: { textAlign: "center", paddingVertical: 32, color: "#9ca3af" },
  statsRow: { flexDirection: "row", justifyContent: "space-around", marginTop: 16, borderTopWidth: 1, borderColor: "#d1d5db", paddingTop: 16 },
  stat: { alignItems: "center" },
  statLabel: { fontSize: 16, fontWeight: "500", marginBottom: 4 },
  statValue: { color: "#6b7280" },
  fabWrap: { position: "absolute", bottom: 24, left: 16, right: 16, alignItems: "center" },
  fab: { flexDirection: "row", alignItems: "center", height: 60, backgroundColor: "#ffc857", borderRadius: 9999, paddingLeft: 8, paddingRight: 24, minWidth: 200 },
  fabIcon: { fontSize: 24, marginRight: 12 },
  fabText: { fontSize: 16, fontWeight: "500" },
});
