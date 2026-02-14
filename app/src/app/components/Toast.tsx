import React, { useEffect } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";

export type ToastType = "success" | "info";

interface ToastProps {
  visible: boolean;
  message: string;
  type: ToastType;
  onHide?: () => void;
  duration?: number;
}

export function Toast({
  visible,
  message,
  type,
  onHide,
  duration = 2500,
}: ToastProps) {
  const opacity = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) return;
    Animated.timing(opacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
    const t = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => onHide?.());
    }, duration);
    return () => clearTimeout(t);
  }, [visible, duration, onHide, opacity]);

  if (!visible) return null;

  const isSuccess = type === "success";
  return (
    <Animated.View
      style={[
        styles.toast,
        isSuccess ? styles.toastSuccess : styles.toastInfo,
        { opacity },
      ]}
    >
      <View style={[styles.iconCircle, isSuccess ? styles.iconSuccess : styles.iconInfo]}>
        <Text style={styles.iconText}>{isSuccess ? "✓" : "i"}</Text>
      </View>
      <Text style={[styles.message, isSuccess ? styles.messageSuccess : styles.messageInfo]}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    top: 56,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 9999,
  },
  toastSuccess: { backgroundColor: "#e8fcf0" },
  toastInfo: { backgroundColor: "#eff6ff" },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  iconSuccess: { backgroundColor: "#22c55e" },
  iconInfo: { backgroundColor: "#3b82f6" },
  iconText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  message: { flex: 1, fontSize: 15, fontWeight: "500" },
  messageSuccess: { color: "#166534" },
  messageInfo: { color: "#1d4ed8" },
});
