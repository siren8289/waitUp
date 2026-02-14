import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useApp, type Store } from "../../../context/AppContext";
import { BottomTabBar } from "../components/BottomTabBar";

const DAYS_KR = ["일", "월", "화", "수", "목", "금", "토"];
const TIME_SLOTS = [
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
];

function getDaysInMonth(year: number, month: number) {
  const first = new Date(year, month - 1, 1);
  const last = new Date(year, month, 0);
  const days = last.getDate();
  const startWeekday = first.getDay();
  return { days, startWeekday };
}

const MONTH_NAMES = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
];

export function ReservationPage() {
  const router = useRouter();
  const pathname = usePathname();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { stores } = useApp();
  const store = stores.find((s: Store) => s.id === Number(id));

  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [selectedDate, setSelectedDate] = useState<number | null>(today.getDate());
  const [time, setTime] = useState("");
  const [partySize, setPartySize] = useState(2);
  const [step, setStep] = useState(1);

  const { days, startWeekday } = useMemo(
    () => getDaysInMonth(year, month),
    [year, month]
  );
  const calendarCells = useMemo(() => {
    const cells: (number | null)[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= days; d++) cells.push(d);
    return cells;
  }, [days, startWeekday]);

  if (!store) {
    return (
      <View style={styles.centered}>
        <Text>매장을 찾을 수 없습니다.</Text>
      </View>
    );
  }

  const prevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
    setSelectedDate(null);
  };
  const nextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
    setSelectedDate(null);
  };

  const handleNext = () => {
    if (step === 1) {
      if (selectedDate == null) {
        Alert.alert("알림", "날짜를 선택해주세요.");
        return;
      }
      if (!time) {
        Alert.alert("알림", "시간을 선택해주세요.");
        return;
      }
      setStep(2);
    } else {
      Alert.alert("완료", "예약이 확정되었습니다!", [
        { text: "확인", onPress: () => router.replace("/(individual)/home") },
      ]);
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Pressable
          onPress={() => (step === 1 ? router.back() : setStep(1))}
          style={styles.backBtn}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>
        <Text style={styles.title}>
          {step === 1 ? "예약하기" : "예약 확인"}
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {step === 1 ? (
          <>
            <View style={styles.venueCard}>
              <Text style={styles.venueName}>{store.name}</Text>
              <Text style={styles.venueMeta}>
                {store.category} · {store.distance}
              </Text>
            </View>

            {/* 날짜 선택 */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="calendar-today" size={22} color="#1a1a1a" style={{ marginRight: 10 }} />
                <Text style={styles.cardTitle}>날짜 선택</Text>
              </View>
              <View style={styles.monthRow}>
                <Pressable onPress={prevMonth} style={styles.monthArrow}>
                  <Text style={styles.monthArrowText}>‹</Text>
                </Pressable>
                <Text style={styles.monthLabel}>
                  {MONTH_NAMES[month - 1]} {year}
                </Text>
                <Pressable onPress={nextMonth} style={styles.monthArrow}>
                  <Text style={styles.monthArrowText}>›</Text>
                </Pressable>
              </View>
              <View style={styles.weekdayRow}>
                {DAYS_KR.map((d) => (
                  <Text key={d} style={styles.weekday}>
                    {d}
                  </Text>
                ))}
              </View>
              <View style={styles.calendarGrid}>
                {calendarCells.map((day, i) =>
                  day === null ? (
                    <View key={`e-${i}`} style={styles.dayCell} />
                  ) : (
                    <Pressable
                      key={day}
                      style={[
                        styles.dayCell,
                        selectedDate === day && styles.dayCellSelected,
                      ]}
                      onPress={() => setSelectedDate(day)}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          selectedDate === day && styles.dayTextSelected,
                        ]}
                      >
                        {day}
                      </Text>
                    </Pressable>
                  )
                )}
              </View>
            </View>

            {/* 시간 선택 */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="schedule" size={22} color="#1a1a1a" style={{ marginRight: 10 }} />
                <Text style={styles.cardTitle}>시간 선택</Text>
              </View>
              <View style={styles.timeGrid}>
                {TIME_SLOTS.map((t) => (
                  <Pressable
                    key={t}
                    style={[styles.timeChip, time === t && styles.timeChipActive]}
                    onPress={() => setTime(t)}
                  >
                    <Text
                      style={[
                        styles.timeChipText,
                        time === t && styles.timeChipTextActive,
                      ]}
                    >
                      {t}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* 인원 선택 */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="people" size={22} color="#1a1a1a" style={{ marginRight: 10 }} />
                <Text style={styles.cardTitle}>인원 선택</Text>
              </View>
              <View style={styles.partyRow}>
                <Pressable
                  style={styles.partyBtn}
                  onPress={() => setPartySize((n) => Math.max(1, n - 1))}
                >
                  <Text style={styles.partyBtnText}>−</Text>
                </Pressable>
                <Text style={styles.partyValue}>{partySize}명</Text>
                <Pressable
                  style={styles.partyBtn}
                  onPress={() => setPartySize((n) => Math.min(10, n + 1))}
                >
                  <Text style={styles.partyBtnText}>+</Text>
                </Pressable>
              </View>
            </View>

            <Pressable style={styles.nextBtn} onPress={handleNext}>
              <Text style={styles.nextBtnText}>다음</Text>
            </Pressable>
          </>
        ) : (
          <>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>예약 정보</Text>
              <Text style={styles.summaryRow}>매장: {store.name}</Text>
              <Text style={styles.summaryRow}>
                날짜: {year}년 {month}월 {selectedDate}일
              </Text>
              <Text style={styles.summaryRow}>시간: {time}</Text>
              <Text style={styles.summaryRow}>인원: {partySize}명</Text>
            </View>
            <Pressable style={styles.nextBtn} onPress={handleNext}>
              <Text style={styles.nextBtnText}>예약 확정</Text>
            </Pressable>
          </>
        )}
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#fafaf8" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 48,
    height: 56,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  backBtn: { padding: 8 },
  backText: { fontSize: 24, color: "#374151" },
  title: { fontSize: 18, fontWeight: "600", color: "#1a1a1a" },
  placeholder: { width: 40 },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 100 },
  venueCard: { marginBottom: 20 },
  venueName: { fontSize: 22, fontWeight: "700", color: "#1a1a1a" },
  venueMeta: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#eee",
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },
  monthRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  monthArrow: { padding: 8 },
  monthArrowText: { fontSize: 24, color: "#6b7280" },
  monthLabel: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },
  weekdayRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  weekday: {
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "500",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayCell: {
    width: "14.28%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
    borderRadius: 12,
  },
  dayCellSelected: { backgroundColor: "#dcfce7" },
  dayText: { fontSize: 14, color: "#1a1a1a" },
  dayTextSelected: { color: "#166534", fontWeight: "600" },
  timeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  timeChip: {
    width: "30%",
    minWidth: 90,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: "#f0fdf4",
    alignItems: "center",
  },
  timeChipActive: { backgroundColor: "#bbf7d0" },
  timeChipText: { fontSize: 15, color: "#1a1a1a" },
  timeChipTextActive: { color: "#166534", fontWeight: "600" },
  partyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  partyBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#f0fdf4",
    justifyContent: "center",
    alignItems: "center",
  },
  partyBtnText: { fontSize: 22, color: "#166534", fontWeight: "600" },
  partyValue: { fontSize: 20, fontWeight: "700", color: "#1a1a1a", minWidth: 56, textAlign: "center" },
  nextBtn: {
    height: 56,
    backgroundColor: "#ffc857",
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  nextBtnText: { fontSize: 17, fontWeight: "600", color: "#1a1a1a" },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#eee",
  },
  summaryTitle: { fontSize: 18, fontWeight: "600", marginBottom: 16 },
  summaryRow: { fontSize: 15, color: "#374151", marginBottom: 8 },
});
