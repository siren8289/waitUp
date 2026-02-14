import { View, Text, StyleSheet } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function StoreDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { stores } = useApp();
  const store = stores.find((s) => s.id === Number(id));

  if (!store) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>매장을 찾을 수 없습니다</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{store.name}</Text>
      <Text style={styles.subtitle}>{store.category} · {store.waitTime}</Text>
      <Link href={`/(individual)/reservation/${id}`} asChild>
        <Text style={styles.link}>예약하기</Text>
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
  subtitle: { fontSize: 14, color: "#6b7280", marginTop: 8 },
  link: { fontSize: 16, color: "#2563eb", marginTop: 16 },
});
