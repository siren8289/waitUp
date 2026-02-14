import React from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useApp } from "../../../context/AppContext";
import { BottomTabBar } from "../components/BottomTabBar";

const SETTINGS_ITEMS = [
  { label: "알림", iconName: "notifications" as const },
  { label: "위치", iconName: "location-on" as const },
  { label: "개인정보", iconName: "lock" as const },
  { label: "언어", iconName: "language" as const },
];

const CUSTOMER_ITEMS = [
  { label: "FAQ", iconName: "help-outline" as const },
  { label: "문의하기", iconName: "chat-bubble-outline" as const },
  { label: "신고하기", iconName: "report" as const },
];

const SHARE_ITEMS = [
  { label: "가족/친구 공유 설정", iconName: "people" as const },
];

function MenuRow({
  iconName,
  label,
  last,
  onPress,
}: {
  iconName: React.ComponentProps<typeof MaterialIcons>["name"];
  label: string;
  last?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable style={[styles.menuRow, last && styles.menuRowLast]} onPress={onPress}>
      <MaterialIcons name={iconName} size={22} color="#4b5563" style={styles.menuIcon} />
      <Text style={styles.menuLabel}>{label}</Text>
      <MaterialIcons name="chevron-right" size={22} color="#9ca3af" />
    </Pressable>
  );
}

export function SettingsPage() {
  const router = useRouter();
  const { user } = useApp();

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>설정</Text>

        <View style={styles.profile}>
          <View style={styles.avatar} />
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <Pressable style={styles.editBtn}>
            <Text style={styles.editBtnText}>프로필 편집</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>설정</Text>
          <View style={styles.menuCard}>
            {SETTINGS_ITEMS.map((item, i) => (
              <MenuRow
                key={i}
                iconName={item.iconName}
                label={item.label}
                last={i === SETTINGS_ITEMS.length - 1}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>고객센터</Text>
          <View style={styles.menuCard}>
            {CUSTOMER_ITEMS.map((item, i) => (
              <MenuRow
                key={i}
                iconName={item.iconName}
                label={item.label}
                last={i === CUSTOMER_ITEMS.length - 1}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>공유</Text>
          <View style={styles.menuCard}>
            {SHARE_ITEMS.map((item, i) => (
              <MenuRow
                key={i}
                iconName={item.iconName}
                label={item.label}
                last={i === SHARE_ITEMS.length - 1}
              />
            ))}
          </View>
        </View>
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
    textAlign: "center",
    marginBottom: 24,
  },
  profile: { alignItems: "center", marginBottom: 32 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#1d3557",
    marginBottom: 12,
  },
  userName: { fontSize: 20, fontWeight: "700", color: "#1a1a1a" },
  userEmail: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  editBtn: {
    marginTop: 12,
    backgroundColor: "#ffc857",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 9999,
  },
  editBtnText: { fontSize: 14, fontWeight: "600", color: "#1a1a1a" },
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 12,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: "#fef8e7",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ffe08a",
    overflow: "hidden",
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "rgba(254,243,199,0.8)",
  },
  menuRowLast: { borderBottomWidth: 0 },
  menuIcon: { marginRight: 12 },
  menuLabel: { flex: 1, fontSize: 16, color: "#1a1a1a" },
});
