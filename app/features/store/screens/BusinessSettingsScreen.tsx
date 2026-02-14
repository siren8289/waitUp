import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export function BusinessSettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>사업자 설정</Text>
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
  link: { fontSize: 16, color: "#2563eb", marginTop: 16 },
});
