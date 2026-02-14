import { View, Text, StyleSheet, FlatList } from "react-native";
import { Link } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function BusinessQueueListScreen() {
  const { businessQueue } = useApp();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>대기열 목록</Text>
      <FlatList
        data={businessQueue}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>{item.partySize}명 · {item.time}</Text>
          </View>
        )}
      />
      <Link href="/(business)/home" asChild>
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
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  name: { fontSize: 16, fontWeight: "600", color: "#1D3557" },
  meta: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  link: { fontSize: 16, color: "#2563eb", marginTop: 16 },
});
