import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function QueueStatusScreen() {
  const { myQueue } = useApp();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>대기 현황</Text>
      {myQueue?.active ? (
        <>
          <Text style={styles.subtitle}>{myQueue.storeName}</Text>
          <Text style={styles.info}>대기 번호: {myQueue.currentWaitNumber}</Text>
          <Text style={styles.info}>예상 대기: {myQueue.estimatedWaitTime}</Text>
        </>
      ) : (
        <Text style={styles.subtitle}>대기 중인 매장이 없습니다</Text>
      )}
      <Link href="/(individual)/home" asChild>
        <Text style={styles.link}>홈으로</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 60,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#1D3557" },
  subtitle: { fontSize: 16, color: "#6b7280", marginTop: 8 },
  info: { fontSize: 14, color: "#374151", marginTop: 4 },
  link: { fontSize: 16, color: "#2563eb", marginTop: 24 },
});
