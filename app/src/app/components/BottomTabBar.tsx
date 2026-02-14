import React from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { useRouter, usePathname } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

const TAB_CONFIG = [
  { key: "home", iconName: "home" as const, route: "/(individual)/home" },
  { key: "search", iconName: "search" as const, route: "/(individual)/map" },
  { key: "calendar", iconName: "calendar-today" as const, route: "/(individual)/queue" },
  { key: "settings", iconName: "settings" as const, route: "/(individual)/settings" },
  { key: "profile", iconName: "person" as const, route: "/(individual)/mypage" },
];

export function BottomTabBar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.tabBar}>
      {TAB_CONFIG.map((tab) => {
        const isActive =
          pathname === tab.route ||
          (tab.key === "home" && (pathname === "/(individual)/home" || pathname === "/(individual)")) ||
          (tab.key === "search" && pathname?.includes("map")) ||
          (tab.key === "calendar" && pathname?.includes("queue")) ||
          (tab.key === "settings" && pathname?.includes("settings")) ||
          (tab.key === "profile" && pathname?.includes("mypage"));
        return (
          <Pressable
            key={tab.key}
            style={styles.tabItem}
            onPress={() => router.push(tab.route as any)}
          >
            <MaterialIcons
              name={tab.iconName}
              size={24}
              color={isActive ? "#1a1a1a" : "#9ca3af"}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 64,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingBottom: 20,
  },
  tabItem: { padding: 12 },
});
