import React, { useState } from "react";
import { View, Text, StyleSheet, Switch, Pressable } from "react-native";
import { router } from "expo-router";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.row}>
        <Text>Dark mode (placeholder)</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <View style={styles.row}>
        <Text>Notifications (placeholder)</Text>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>

      <Pressable style={styles.btn} onPress={() => router.back()}>
        <Text style={styles.btnText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#fff", padding: 16, paddingTop: 30 },
  title: { fontSize: 20, fontWeight: "800", textAlign: "center", marginBottom: 18 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  btn: { marginTop: 24, alignSelf: "center", paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10, borderWidth: 1, borderColor: "#ddd" },
  btnText: { fontWeight: "700" },
});
