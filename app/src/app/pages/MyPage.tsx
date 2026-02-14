import React from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useApp } from "../../../context/AppContext";
import { BottomTabBar } from "../components/BottomTabBar";

const MENU_ITEMS = [
  { label: "찜한 매장", iconName: "favorite" as const, iconBg: true, count: 12 },
  { label: "결제 관리", iconName: "credit-card" as const },
  { label: "알림 설정", iconName: "notifications" as const },
  { label: "환경 설정", iconName: "settings" as const },
];

export function MyPage() {
  const router = useRouter();
  const { user } = useApp();

  const handleLogout = () => router.replace("/");

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>마이페이지</Text>

        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <MaterialIcons name="person" size={36} color="rgba(255,255,255,0.8)" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{user.name}님</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>5</Text>
              <Text style={styles.statLabel}>이번 달 줄서기</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>2</Text>
              <Text style={styles.statLabel}>보유 쿠폰</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, i) => (
            <Pressable
              key={i}
              style={[styles.menuRow, i === MENU_ITEMS.length - 1 && styles.menuRowLast]}
            >
              <View style={[styles.menuIconWrap, item.iconBg && styles.menuIconWrapYellow]}>
                <MaterialIcons name={item.iconName} size={20} color={item.iconBg ? "#dc2626" : "#4b5563"} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              {item.count != null && (
                <Text style={styles.menuCountBlue}>{item.count}</Text>
              )}
              <MaterialIcons name="chevron-right" size={22} color="#9ca3af" />
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <MaterialIcons name="logout" size={20} color="#6b7280" />
          <Text style={styles.logoutText}>로그아웃</Text>
        </Pressable>
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#fafaf8" },
  container: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 48, paddingBottom: 96 },
  screenTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: "#1d3557",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
  },
  profileRow: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  profileInfo: { flex: 1 },
  userName: { fontSize: 18, fontWeight: "700", color: "#fff" },
  userEmail: { fontSize: 14, color: "rgba(255,255,255,0.85)", marginTop: 4 },
  statsRow: { flexDirection: "row", marginTop: 20, gap: 12 },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  statValue: { fontSize: 24, fontWeight: "800", color: "#ffc857" },
  statLabel: { fontSize: 12, color: "rgba(255,255,255,0.9)", marginTop: 6 },
  menuCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#eee",
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#f3f4f6",
  },
  menuRowLast: { borderBottomWidth: 0 },
  menuIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuIconWrapYellow: { backgroundColor: "#fef3c7" },
  menuLabel: { flex: 1, fontSize: 16, color: "#1a1a1a" },
  menuCount: { fontSize: 14, color: "#6b7280", marginRight: 8 },
  menuCountBlue: { fontSize: 14, color: "#1d4ed8", fontWeight: "600", marginRight: 8 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
  },
  logoutText: { fontSize: 16, color: "#6b7280", fontWeight: "500" },
});
