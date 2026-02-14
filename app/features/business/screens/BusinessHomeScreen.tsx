import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function BusinessHomeScreen() {
  const { businessStats } = useApp();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>사업자 홈</Text>
      <Text style={styles.subtitle}>오늘 평균 대기: {businessStats.todayAverage}</Text>
      <Link href="/(business)/queue-list" asChild>
        <Text style={styles.link}>대기열 목록</Text>
      </Link>
      <Link href="/(business)/settings" asChild>
        <Text style={styles.link}>설정</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E9F1E5",
    padding: 20,
    paddingTop: 60,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#1D3557" },
  subtitle: { fontSize: 16, color: "#6b7280", marginTop: 8 },
  link: { fontSize: 16, color: "#2563eb", marginTop: 12 },
});
