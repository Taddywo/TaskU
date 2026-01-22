import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function StatsScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Statistics</Text>
      <Text style={styles.text}>Placeholder – tu później będzie wykres / statystyki.</Text>

      <Pressable style={styles.btn} onPress={() => router.back()}>
        <Text style={styles.btnText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", padding: 16 },
  title: { fontSize: 20, fontWeight: "800" },
  text: { marginTop: 10, opacity: 0.8, textAlign: "center" },
  btn: { marginTop: 20, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10, borderWidth: 1, borderColor: "#ddd" },
  btnText: { fontWeight: "700" },
});
