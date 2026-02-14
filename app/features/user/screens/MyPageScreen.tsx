import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function MyPageScreen() {
  const { user } = useApp();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>마이페이지</Text>
      <Text style={styles.subtitle}>{user.name} · {user.email}</Text>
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
  subtitle: { fontSize: 14, color: "#6b7280", marginTop: 8 },
  link: { fontSize: 16, color: "#2563eb", marginTop: 16 },
});
