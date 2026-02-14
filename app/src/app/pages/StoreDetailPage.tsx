import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  Clipboard,
  Linking,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useApp, type Store } from "../../../context/AppContext";
import { BottomTabBar } from "../components/BottomTabBar";

// Mock detail data (can be moved to store type / API later)
const DEFAULT_HOURS = "09:00 - 21:00";
const DEFAULT_PHONE = "010-1234-5678";
const DEFAULT_BENEFIT = {
  partner: "OUTBACK",
  description: "첫 방문 시 5000원 할인 혜택",
  percent: "20%",
};
const COUPONS = [
  { title: "생일 쿠폰", discount: "30% 할인" },
  { title: "생일 쿠폰", discount: "30% 할인" },
  { title: "생일 쿠폰", discount: "30% 할인" },
];
const NEAREST_STATION = "강동구청 역에서 780m";

function getStoreAddress(store: Store): string {
  return `${store.name}, 서울시 강남구`;
}

export function StoreDetailPage() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { stores, joinQueue } = useApp();
  const store = stores.find((s: Store) => s.id === Number(id));

  if (!store) {
    return (
      <View style={styles.centered}>
        <Text>매장을 찾을 수 없습니다.</Text>
      </View>
    );
  }

  const address = getStoreAddress(store);

  const handleQueue = () => {
    Alert.alert("줄서기", `${store.name}에 줄서기를 시작하시겠습니까?`, [
      { text: "취소", style: "cancel" },
      {
        text: "확인",
        onPress: () => {
          joinQueue(store.id, 2);
          router.replace("/(individual)/queue?toast=started");
        },
      },
    ]);
  };

  const handleReservation = () =>
    router.push(`/(individual)/reservation/${store.id}`);

  const handleCopy = () => {
    Clipboard.setString(address);
    Alert.alert("알림", "주소가 복사되었습니다.");
  };

  const handleDirections = async () => {
    const encoded = encodeURIComponent(address);
    const url =
      Platform.OS === "ios"
        ? `https://maps.apple.com/?q=${encoded}`
        : `https://www.google.com/maps/search/?api=1&query=${encoded}`;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) Linking.openURL(url);
    else Alert.alert("알림", "지도 앱을 열 수 없습니다.");
  };

  const handleCall = () => {
    Linking.openURL(`tel:${DEFAULT_PHONE.replace(/-/g, "")}`);
  };

  const handleBenefitPress = () => {
    Alert.alert(
      DEFAULT_BENEFIT.partner,
      `${DEFAULT_BENEFIT.description}\n\n매장 방문 시 직원에게 안내해 주세요.`,
      [{ text: "확인" }]
    );
  };

  const handleCouponPress = (title: string, discount: string) => {
    Alert.alert("쿠폰 저장", `${title} ${discount} 쿠폰이 저장되었습니다.`, [
      { text: "확인" },
    ]);
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backText}>←</Text>
          </Pressable>
          <Text style={styles.headerTitle}>WAITUP</Text>
        </View>

        {/* Business info card */}
        <View style={styles.infoCard}>
          <Text style={styles.storeName}>{store.name}</Text>
          <View style={styles.infoRow}>
            <MaterialIcons name="schedule" size={20} color="#4b5563" style={styles.infoIcon} />
            <Text style={styles.infoLabel}>운영시간</Text>
            <Text style={styles.infoValue}>{DEFAULT_HOURS}</Text>
          </View>
          <Pressable style={styles.infoRow} onPress={handleCall}>
            <MaterialIcons name="phone" size={20} color="#4b5563" style={styles.infoIcon} />
            <Text style={styles.infoLabel}>전화</Text>
            <Text style={styles.infoValue}>{DEFAULT_PHONE}</Text>
          </Pressable>
        </View>

        {/* 혜택&제휴 */}
        <Text style={styles.sectionTitle}>혜택&제휴</Text>
        <Pressable style={styles.benefitCard} onPress={handleBenefitPress}>
          <View style={styles.benefitLeft}>
            <Text style={styles.benefitPartner}>{DEFAULT_BENEFIT.partner}</Text>
            <Text style={styles.benefitDesc}>{DEFAULT_BENEFIT.description}</Text>
          </View>
          <Text style={styles.benefitPercent}>{DEFAULT_BENEFIT.percent}</Text>
        </Pressable>

        {/* 쿠폰 */}
        <Text style={styles.sectionTitle}>쿠폰</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.couponScroll}
        >
          {COUPONS.map((c, i) => (
            <Pressable
              key={i}
              style={styles.couponCard}
              onPress={() => handleCouponPress(c.title, c.discount)}
            >
              <View style={styles.couponIconWrap}>
                <MaterialIcons name="cake" size={28} color="#b45309" />
              </View>
              <Text style={styles.couponTitle}>{c.title}</Text>
              <Text style={styles.couponDiscount}>{c.discount}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* 위치 */}
        <Text style={styles.sectionTitle}>위치</Text>
        <Pressable style={styles.mapPlaceholder} onPress={handleDirections}>
          <Text style={styles.mapPlaceholderText}>지도</Text>
        </Pressable>
        <View style={styles.locationRow}>
          <MaterialIcons name="location-on" size={20} color="#1a1a1a" />
          <Text style={styles.locationDistance}>{store.distance}</Text>
          <Pressable onPress={handleCopy} style={styles.copyBtn}>
            <Text style={styles.copyBtnText}>복사</Text>
          </Pressable>
        </View>
        <View style={styles.transportRow}>
          <MaterialIcons name="directions-bus" size={18} color="#6b7280" />
          <Text style={styles.transportText}>{NEAREST_STATION}</Text>
        </View>
        <View style={styles.transportRow}>
          <MaterialIcons name="train" size={18} color="#6b7280" />
          <Text style={styles.transportText}>{NEAREST_STATION}</Text>
        </View>
        <Pressable style={styles.directionsBtn} onPress={handleDirections}>
          <Text style={styles.directionsBtnText}>길찾기</Text>
        </Pressable>

        {/* Action buttons */}
        <View style={styles.actionRow}>
          <Pressable style={styles.queueBtn} onPress={handleQueue}>
            <Text style={styles.queueBtnText}>줄서기</Text>
          </Pressable>
          <Pressable style={styles.reserveBtn} onPress={handleReservation}>
            <Text style={styles.reserveBtnText}>예약하기</Text>
          </Pressable>
        </View>
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#fafaf8" },
  container: { flex: 1 },
  content: { paddingBottom: 96 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },

  header: {
    height: 56,
    backgroundColor: "#1d3557",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 48,
  },
  backBtn: { position: "absolute", left: 16, top: 48, zIndex: 1, padding: 8 },
  backText: { fontSize: 24, color: "#fff" },
  headerTitle: { color: "#ffc857", fontSize: 22, fontWeight: "700" },

  infoCard: {
    backgroundColor: "#e8e8e8",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
  },
  storeName: { fontSize: 20, fontWeight: "700", color: "#1a1a1a" },
  infoRow: { flexDirection: "row", alignItems: "center", marginTop: 12 },
  infoIcon: { marginRight: 8 },
  infoLabel: { fontSize: 14, color: "#6b7280", marginRight: 8 },
  infoValue: { fontSize: 14, color: "#1a1a1a", fontWeight: "500" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginLeft: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  benefitCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#e8e8e8",
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
  },
  benefitLeft: { flex: 1 },
  benefitPartner: { fontSize: 16, fontWeight: "700", color: "#1a1a1a" },
  benefitDesc: { fontSize: 14, color: "#4b5563", marginTop: 4 },
  benefitPercent: { fontSize: 20, fontWeight: "800", color: "#1d3557", marginLeft: 12 },

  couponScroll: { paddingHorizontal: 20, gap: 12, paddingBottom: 8 },
  couponCard: {
    width: 120,
    backgroundColor: "#dcfce7",
    borderWidth: 1,
    borderColor: "#86efac",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
  },
  couponIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fef3c7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  couponTitle: { fontSize: 13, fontWeight: "600", color: "#1a1a1a" },
  couponDiscount: { fontSize: 12, color: "#15803d", marginTop: 2 },

  mapPlaceholder: {
    height: 180,
    backgroundColor: "#d1d5db",
    marginHorizontal: 20,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  mapPlaceholderText: { fontSize: 16, color: "#6b7280" },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 12,
    gap: 8,
  },
  locationDistance: { fontSize: 15, color: "#1a1a1a", flex: 1 },
  copyBtn: { paddingVertical: 4, paddingHorizontal: 12 },
  copyBtnText: { fontSize: 14, color: "#1d3557", fontWeight: "500" },
  transportRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 8,
    gap: 8,
  },
  transportText: { fontSize: 14, color: "#6b7280" },
  directionsBtn: {
    marginHorizontal: 20,
    marginTop: 16,
    height: 48,
    backgroundColor: "#ffc857",
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
  },
  directionsBtnText: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },

  actionRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 24,
    gap: 12,
  },
  queueBtn: {
    flex: 1,
    height: 56,
    backgroundColor: "#ffc857",
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
  },
  queueBtnText: { fontSize: 17, fontWeight: "600", color: "#1a1a1a" },
  reserveBtn: {
    flex: 1,
    height: 56,
    backgroundColor: "#ffc857",
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
  },
  reserveBtnText: { fontSize: 17, fontWeight: "600", color: "#1a1a1a" },
});
