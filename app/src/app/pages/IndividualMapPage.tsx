import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useApp } from "../../../context/AppContext";

const CATEGORIES = ["음식점", "카페", "병원", "미용실", "쇼핑"];

export function IndividualMapPage() {
  const router = useRouter();
  const { stores } = useApp();
  const [activeCategory, setActiveCategory] = useState("음식점");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>매장 지도</Text>
      </View>
      <View style={styles.filterRow}>
        {CATEGORIES.map((cat) => (
          <Pressable key={cat} style={[styles.filterChip, activeCategory === cat && styles.filterChipActive]} onPress={() => setActiveCategory(cat)}>
            <Text style={[styles.filterChipText, activeCategory === cat && styles.filterChipTextActive]}>{cat}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {(stores || []).map((store) => (
          <Pressable key={store.id} style={styles.storeRow} onPress={() => router.push(`/(individual)/store/${store.id}`)}>
            <View style={styles.storeThumb}><Text style={styles.storeThumbText}>WAITUP</Text></View>
            <View style={styles.storeInfo}>
              <Text style={styles.storeName}>{store.name}</Text>
              <Text style={styles.storeMeta}>📍 {store.distance} · ⏱ {store.waitTime}</Text>
            </View>
            <Text style={styles.chevron}>→</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f7f0" },
  header: { flexDirection: "row", alignItems: "center", height: 56, paddingHorizontal: 8, paddingTop: 48 },
  backBtn: { padding: 8 },
  backText: { fontSize: 24, color: "#374151" },
  title: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "500" },
  filterRow: { flexDirection: "row", gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 9999, backgroundColor: "#e5e7eb" },
  filterChipActive: { backgroundColor: "#1d3557" },
  filterChipText: { fontSize: 14, color: "#374151" },
  filterChipTextActive: { color: "#fff" },
  list: { flex: 1 },
  listContent: { padding: 16, paddingBottom: 32 },
  storeRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 16, padding: 16, marginBottom: 12 },
  storeThumb: { width: 56, height: 56, backgroundColor: "#1d3557", borderRadius: 12, justifyContent: "center", alignItems: "center", marginRight: 12 },
  storeThumbText: { color: "#ffc857", fontSize: 10 },
  storeInfo: { flex: 1 },
  storeName: { fontWeight: "500", fontSize: 16 },
  storeMeta: { fontSize: 12, color: "#6b7280", marginTop: 4 },
  chevron: { fontSize: 18, color: "#9ca3af" },
});
