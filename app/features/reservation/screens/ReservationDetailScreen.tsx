import { View, Text, StyleSheet } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";

export function ReservationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>예약</Text>
      <Text style={styles.subtitle}>매장 ID: {id}</Text>
      <Link href="/(individual)/queue" asChild>
        <Text style={styles.link}>대기 현황</Text>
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
