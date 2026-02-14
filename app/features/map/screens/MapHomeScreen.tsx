import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export function MapHomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>지도</Text>
      <Link href="/(individual)/store/1" asChild>
        <Text style={styles.link}>매장 상세 (ID 1)</Text>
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
  link: { fontSize: 16, color: "#2563eb", marginTop: 12 },
});
