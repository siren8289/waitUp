import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { useApp } from "../../../context/AppContext";

export function IndividualHomeScreen() {
  const { user } = useApp();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>개인 홈</Text>
      <Text style={styles.subtitle}>{user.name}님 안녕하세요</Text>
      <Link href="/(individual)/map" asChild>
        <Text style={styles.link}>지도</Text>
      </Link>
      <Link href="/(individual)/queue" asChild>
        <Text style={styles.link}>대기 현황</Text>
      </Link>
      <Link href="/(individual)/settings" asChild>
        <Text style={styles.link}>설정</Text>
      </Link>
      <Link href="/(individual)/mypage" asChild>
        <Text style={styles.link}>마이페이지</Text>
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
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1D3557",
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    marginTop: 8,
  },
  link: {
    fontSize: 16,
    color: "#2563eb",
    marginTop: 12,
  },
});
