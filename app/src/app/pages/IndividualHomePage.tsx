import React from "react";
import { View, Text, ScrollView, Pressable, TextInput, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useApp } from "../../../context/AppContext";
import { BottomTabBar } from "../components/BottomTabBar";

const CATEGORIES = [
  { iconName: "restaurant" as const, label: "음식점" },
  { iconName: "local-hospital" as const, label: "병원" },
  { iconName: "content-cut" as const, label: "미용실" },
  { iconName: "shopping-cart" as const, label: "쇼핑" },
  { iconName: "miscellaneous-services" as const, label: "서비스" },
];

const FALLBACK_STORES = [
  { id: 1, name: "런던 베이글 뮤지엄", category: "음식점", distance: "150m", waitTime: "45분", teamsWaiting: 24, rating: 4.5, reviewCount: 120, status: "영업중", image: "" },
  { id: 2, name: "블루보틀 역삼", category: "카페", distance: "320m", waitTime: "15분", teamsWaiting: 8, rating: 4.8, reviewCount: 89, status: "영업중", image: "" },
];

export function IndividualHomePage() {
  const { myQueue, stores } = useApp();
  const router = useRouter();
  const safeStores = Array.isArray(stores) && stores.length > 0 ? stores : FALLBACK_STORES;

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {myQueue && (
          <Pressable style={styles.queueCard} onPress={() => router.push("/(individual)/queue")}>
            <Text style={styles.queueStoreName}>{myQueue.storeName}</Text>
            <View style={styles.queueRow}>
              <View style={styles.queueCol}>
                <MaterialIcons name="schedule" size={20} color="#1a1a1a" />
                <Text style={styles.queueLabel}>남은 시간</Text>
                <Text style={styles.queueValue}>{myQueue.estimatedWaitTime}</Text>
              </View>
              <View style={styles.queueCol}>
                <MaterialIcons name="people" size={20} color="#1a1a1a" />
                <Text style={styles.queueLabel}>남은 팀</Text>
                <Text style={styles.queueValue}>{myQueue.teamsAhead}팀 대기</Text>
              </View>
            </View>
            <Pressable style={styles.notifyBtn}>
              <MaterialIcons name="notifications" size={18} color="#1a1a1a" style={{ marginRight: 6 }} />
              <Text style={styles.notifyBtnText}>호출 알림 설정</Text>
            </Pressable>
          </Pressable>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>매장 찾기</Text>
          <View style={styles.searchWrap}>
            <MaterialIcons name="search" size={22} color="#6b7280" />
            <TextInput style={styles.searchInput} placeholder="매장 이름 검색" placeholderTextColor="#9ca3af" />
            <Pressable><MaterialIcons name="tune" size={22} color="#6b7280" /></Pressable>
          </View>
          <View style={styles.locationRow}>
            <MaterialIcons name="location-on" size={16} color="#6b7280" />
            <Text style={styles.locationText}>현재 위치: 강남구 역삼동</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>카테고리</Text>
          <View style={styles.categories}>
            {CATEGORIES.map((cat, i) => (
              <Pressable key={i} style={styles.catItem} onPress={() => router.push("/(individual)/map")}>
                <View style={styles.catIconBox}>
                  <MaterialIcons name={cat.iconName} size={26} color="#4b5563" />
                </View>
                <Text style={styles.catLabel}>{cat.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>추천 매장</Text>
            <Pressable onPress={() => router.push("/(individual)/map")}>
              <Text style={styles.linkText}>매장 리스트 &gt;</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storeScroll} contentContainerStyle={styles.storeScrollContent}>
            {safeStores.filter((s) => s?.id && s?.name).map((store) => (
              <Pressable key={store.id} style={styles.storeCard} onPress={() => router.push(`/(individual)/store/${store.id}`)}>
                <View style={styles.storeThumb}>
                  <Text style={styles.storeThumbText}>WAITUP</Text>
                </View>
                <Text style={styles.storeName} numberOfLines={1}>{store.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>자주 방문한 매장</Text>
          {safeStores
            .filter((s) => s && s.id != null && s.name != null)
            .slice(0, 3)
            .map((store) => (
              <Pressable key={store.id} style={styles.freqCard} onPress={() => router.push(`/(individual)/store/${store.id}`)}>
                <View style={styles.freqThumb}><Text style={styles.freqThumbText}>WAITUP</Text></View>
                <View style={styles.freqBody}>
                  <Text style={styles.freqName}>{store.name}</Text>
                  <Text style={styles.freqMeta}>{store.category ?? ""} · {store.distance ?? ""} 평균 {store.waitTime ?? ""}</Text>
                </View>
              </Pressable>
            ))}
        </View>
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1 },
  content: { flexGrow: 1, padding: 20, paddingTop: 16, paddingBottom: 96, gap: 28 },
  queueCard: {
    backgroundColor: "#fef8e7",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#ffe08a",
  },
  queueStoreName: { fontSize: 16, fontWeight: "600", color: "#1a1a1a", marginBottom: 16 },
  queueRow: { flexDirection: "row", borderTopWidth: 1, borderColor: "rgba(255,200,87,0.5)", paddingTop: 16 },
  queueCol: { flex: 1, alignItems: "center", gap: 4 },
  queueLabel: { fontSize: 12, color: "#6b7280" },
  queueValue: { fontSize: 18, fontWeight: "700", color: "#1a1a1a" },
  notifyBtn: { marginTop: 16, flexDirection: "row", backgroundColor: "#ffc857", height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center" },
  notifyBtnText: { fontSize: 14, fontWeight: "600", color: "#1a1a1a" },
  section: {},
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12, color: "#1a1a1a" },
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  searchWrap: { flexDirection: "row", alignItems: "center", height: 48, backgroundColor: "#f3f4f6", borderRadius: 24, paddingHorizontal: 16, gap: 8 },
  searchInput: { flex: 1, paddingVertical: 0, fontSize: 15 },
  locationRow: { flexDirection: "row", alignItems: "center", marginTop: 10, gap: 4 },
  locationText: { fontSize: 13, color: "#6b7280" },
  linkText: { fontSize: 14, color: "#1d3557", fontWeight: "500" },
  categories: { flexDirection: "row", justifyContent: "space-between", flexWrap: "wrap", gap: 12 },
  catItem: { alignItems: "center", width: "18%", minWidth: 56 },
  catIconBox: { width: 56, height: 56, borderRadius: 16, backgroundColor: "#f3f4f6", justifyContent: "center", alignItems: "center", marginBottom: 8 },
  catLabel: { fontSize: 12, color: "#4b5563", fontWeight: "500" },
  storeScroll: { marginHorizontal: -20 },
  storeScrollContent: { paddingHorizontal: 20, gap: 16, paddingVertical: 4 },
  storeCard: { width: 160, marginRight: 16 },
  storeThumb: { height: 120, backgroundColor: "#1e3a5f", borderRadius: 16, justifyContent: "center", alignItems: "center" },
  storeThumbText: { color: "#ffc857", fontSize: 18, fontWeight: "700" },
  storeName: { marginTop: 10, fontWeight: "600", fontSize: 14, color: "#1a1a1a" },
  freqCard: { flexDirection: "row", backgroundColor: "#fef8e7", borderRadius: 16, padding: 14, marginBottom: 12, alignItems: "center", gap: 14, borderWidth: 1, borderColor: "#fde68a" },
  freqThumb: { width: 56, height: 56, backgroundColor: "#1e3a5f", borderRadius: 12, justifyContent: "center", alignItems: "center" },
  freqThumbText: { color: "#ffc857", fontSize: 11, fontWeight: "700" },
  freqBody: { flex: 1 },
  freqName: { fontWeight: "600", fontSize: 15, color: "#1a1a1a" },
  freqMeta: { fontSize: 13, color: "#6b7280", marginTop: 4 },
});
