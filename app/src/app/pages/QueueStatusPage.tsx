import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet, Alert, Switch } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useApp } from "../../../context/AppContext";
import { Toast } from "../components/Toast";
import { BottomTabBar } from "../components/BottomTabBar";

export function QueueStatusPage() {
  const router = useRouter();
  const params = useLocalSearchParams<{ toast?: string }>();
  const { myQueue, cancelQueue } = useApp();
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [successToast, setSuccessToast] = useState(false);
  const [cancelToast, setCancelToast] = useState(false);

  useEffect(() => {
    if (params.toast === "started") setSuccessToast(true);
  }, [params.toast]);

  if (!myQueue) {
    return (
      <View style={styles.wrapper}>
        <View style={styles.centered}>
          <Text style={styles.emptyText}>현재 대기중인 줄서기가 없습니다.</Text>
          <Pressable style={styles.homeBtn} onPress={() => router.replace("/(individual)/home")}>
            <Text style={styles.homeBtnText}>홈으로 돌아가기</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const handleCancel = () => {
    Alert.alert("취소", "정말 취소하시겠습니까?", [
      { text: "아니오", style: "cancel" },
      {
        text: "예",
        onPress: () => {
          setCancelToast(true);
          cancelQueue();
        },
      },
    ]);
  };

  const participants = myQueue.participants?.length ? myQueue.participants : [
    { name: "예림", status: "대기중" },
    { name: "민수", status: "대기중" },
  ];

  const teamsAhead = Number(myQueue.teamsAhead);
  const teamsDisplay = Number.isNaN(teamsAhead) ? 0 : teamsAhead;

  return (
    <View style={styles.wrapper}>
      <Toast
        visible={successToast}
        message="줄서기가 시작되었습니다!"
        type="success"
        onHide={() => setSuccessToast(false)}
      />
      <Toast
        visible={cancelToast}
        message="줄서기가 취소되었습니다."
        type="info"
        duration={2000}
        onHide={() => {
          setCancelToast(false);
          router.replace("/(individual)/home");
        }}
      />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.title}>줄서기</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* 내 대기 번호 */}
        <View style={styles.numberCard}>
          <Text style={styles.numberLabel}>내 대기 번호</Text>
          <Text style={styles.numberValue}>{myQueue.currentWaitNumber}</Text>
          <View style={styles.numberRow}>
            <View style={styles.numberMetaWrap}>
              <MaterialIcons name="schedule" size={18} color="#4b5563" style={{ marginRight: 6 }} />
              <Text style={styles.numberMeta}>{myQueue.estimatedWaitTime}</Text>
            </View>
            <View style={styles.numberMetaWrap}>
              <MaterialIcons name="people" size={18} color="#4b5563" style={{ marginRight: 6 }} />
              <Text style={styles.numberMeta}>{teamsDisplay}팀</Text>
            </View>
          </View>
        </View>

        {/* 현재 참가자 */}
        <View style={styles.participantCard}>
          <View style={styles.participantHeader}>
            <Text style={styles.participantTitle}>현재 참가자 ({participants.length}명)</Text>
            <View style={styles.participantIcons}>
              <Pressable style={styles.iconBtn}><MaterialIcons name="content-copy" size={20} color="#6b7280" /></Pressable>
              <Pressable style={styles.iconBtn}><MaterialIcons name="share" size={20} color="#6b7280" /></Pressable>
            </View>
          </View>
          {participants.map((p, i) => (
            <View key={i} style={styles.participantRow}>
              <Text style={styles.participantName}>{p.name}</Text>
              <Text style={styles.participantStatus}>{p.status}</Text>
            </View>
          ))}
        </View>

        {/* 매장정보 */}
        <View style={styles.storeCard}>
          <Text style={styles.storeCardTitle}>매장정보</Text>
          <View style={styles.storeCardRow}>
            <Text style={styles.storeAddress}>{myQueue.storeLocation}</Text>
            <Pressable><Text style={styles.moreBtn}>더보기</Text></Pressable>
          </View>
        </View>

        {/* 알림 설정 */}
        <View style={styles.notifyCard}>
          <View style={styles.notifyHeader}>
            <MaterialIcons name="notifications" size={22} color="#1a1a1a" style={{ marginRight: 10 }} />
            <Text style={styles.notifyTitle}>알림 설정</Text>
            <Switch
              value={notifyEnabled}
              onValueChange={setNotifyEnabled}
              trackColor={{ false: "#e5e7eb", true: "#ffc857" }}
              thumbColor="#fff"
              style={styles.toggle}
            />
          </View>
          <Text style={styles.notifyDesc}>5팀전 알림 받기</Text>
        </View>

        <Text style={styles.disclaimer}>매장 상황에 따라 대기시간이 변동될 수 있습니다.</Text>

        <Pressable style={styles.cancelBtn} onPress={handleCancel}>
          <Text style={styles.cancelBtnText}>줄서기 취소</Text>
        </Pressable>
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#f5f5f5" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  emptyText: { fontSize: 16, color: "#6b7280", marginBottom: 20, textAlign: "center" },
  homeBtn: { backgroundColor: "#ffc857", paddingHorizontal: 28, paddingVertical: 14, borderRadius: 24 },
  homeBtnText: { fontWeight: "600", fontSize: 15 },
  header: { flexDirection: "row", alignItems: "center", height: 56, paddingHorizontal: 8, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#eee" },
  backBtn: { padding: 12 },
  backText: { fontSize: 28, color: "#1a1a1a", fontWeight: "300" },
  title: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "600", color: "#1a1a1a" },
  headerRight: { width: 44 },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 100, gap: 16 },
  numberCard: { backgroundColor: "#fef8e7", borderRadius: 20, padding: 20, borderWidth: 1, borderColor: "#fde68a" },
  numberLabel: { fontSize: 14, color: "#6b7280", marginBottom: 8 },
  numberValue: { fontSize: 28, fontWeight: "700", color: "#1a1a1a", marginBottom: 12 },
  numberRow: { flexDirection: "row", gap: 24 },
  numberMetaWrap: { flexDirection: "row", alignItems: "center" },
  numberMeta: { fontSize: 15, color: "#4b5563" },
  participantCard: { backgroundColor: "#fef8e7", borderRadius: 20, padding: 20, borderWidth: 1, borderColor: "#fde68a" },
  participantHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  participantTitle: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },
  participantIcons: { flexDirection: "row", gap: 12 },
  iconBtn: { padding: 4 },
  participantRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12, borderTopWidth: 1, borderTopColor: "rgba(0,0,0,0.06)" },
  participantName: { fontSize: 15, color: "#1a1a1a" },
  participantStatus: { fontSize: 14, color: "#6b7280" },
  storeCard: { backgroundColor: "#f3f4f6", borderRadius: 20, padding: 20 },
  storeCardTitle: { fontSize: 16, fontWeight: "600", color: "#1a1a1a", marginBottom: 8 },
  storeCardRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  storeAddress: { fontSize: 14, color: "#4b5563", flex: 1 },
  moreBtn: { fontSize: 14, color: "#1d3557", fontWeight: "500", paddingVertical: 4, paddingHorizontal: 8 },
  notifyCard: { backgroundColor: "#ecfdf5", borderRadius: 20, padding: 20, borderWidth: 1, borderColor: "#a7f3d0" },
  notifyHeader: { flexDirection: "row", alignItems: "center" },
  notifyTitle: { fontSize: 16, fontWeight: "600", color: "#1a1a1a", flex: 1 },
  toggle: {},
  notifyDesc: { fontSize: 14, color: "#6b7280", marginTop: 8, marginLeft: 30 },
  disclaimer: { fontSize: 13, color: "#9ca3af", textAlign: "center", marginTop: 8 },
  cancelBtn: { backgroundColor: "#ffc857", height: 56, borderRadius: 28, justifyContent: "center", alignItems: "center", marginTop: 24 },
  cancelBtnText: { fontSize: 16, fontWeight: "600", color: "#1a1a1a" },
});
