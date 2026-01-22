import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, Pressable, Image, ScrollView, Alert } from "react-native";
import { router } from "expo-router";

type Profile = {
  id: number;
  displayName: string;
  handle: string; // już z "@"
  avatarUrl: string | null;
  daysStreak: number;
  points: number;
};

const API_BASE = process.env.EXPO_PUBLIC_API_URL

export default function AccountScreen() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  // placeholder wykresu (na razie)
  const last7DaysPoints = useMemo(() => [20, 35, 10, 60, 25, 70, 40], []);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`${API_BASE}/api/profile`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = (await res.json()) as Profile;
        setProfile(json);
      } catch (e: any) {
        setError(e?.message ?? "Nie udało się pobrać profilu");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const name = profile?.displayName ?? "—";
  const handle = profile?.handle ?? "—";
  const streakDays = profile?.daysStreak ?? 0;
  const points = profile?.points ?? 0;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.panel}>
        {/* top icons */}
        <View style={styles.topRow}>
          <Pressable onPress={() => router.push("../stats")} hitSlop={10}>
            <Image source={require("../../assets/icons/stats.png")} style={styles.smallIcon} />
          </Pressable>

          <Pressable onPress={() => router.push("../settings")} hitSlop={10}>
            <Image source={require("../../assets/icons/options.png")} style={styles.smallIcon} />
          </Pressable>
        </View>

        {/* loading / error */}
        {loading && <Text style={styles.centerText}>Ładowanie profilu...</Text>}
        {!loading && error && <Text style={styles.centerText}>Błąd: {error}</Text>}

        {/* avatar + user */}
        <View style={styles.center}>
          <Pressable
            onPress={() => Alert.alert("TODO", "Dodawanie zdjęcia profilowego (później)")}
            style={styles.avatarWrap}
          >
            {/* placeholder - na razie lokalna ikonka */}
            <Image source={require("../../assets/icons/user.png")} style={styles.avatarImg} />
          </Pressable>

          <Text style={styles.name}>{name}</Text>
          <Text style={styles.handle}>{handle}</Text>

          <Pressable style={styles.addFriendsBtn} onPress={() => Alert.alert("TODO", "Add friends (placeholder)")}>
            <Text style={styles.addFriendsText}>+ ADD FRIENDS</Text>
          </Pressable>
        </View>

        {/* streak / points */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{streakDays}</Text>
            <Text style={styles.statLabel}>days streak</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{points}</Text>
            <Text style={styles.statLabel}>points</Text>
          </View>
        </View>

        {/* basic stats on scroll (placeholder) */}
        <Text style={styles.sectionTitle}>Points (last 7 days)</Text>
        <View style={styles.bars}>
          {last7DaysPoints.map((v, idx) => (
            <View key={idx} style={styles.barRow}>
              <Text style={styles.barLabel}>Day {idx + 1}</Text>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${Math.min(100, (v / 80) * 100)}%` }]} />
              </View>
              <Text style={styles.barValue}>{v}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, backgroundColor: "#fff", padding: 14, alignItems: "center" },
  panel: { width: "100%", borderWidth: 1, borderColor: "#e7b3b3", padding: 14, minHeight: 520 },

  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  smallIcon: { width: 32, height: 32, resizeMode: "contain" },

  centerText: { marginTop: 10, textAlign: "center" },

  center: { alignItems: "center", marginTop: 10 },
  avatarWrap: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: "#7aa889",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImg: { width: "100%", height: "100%", resizeMode: "cover" },

  name: { marginTop: 10, fontSize: 18, fontWeight: "700" },
  handle: { marginTop: 2, opacity: 0.75 },

  addFriendsBtn: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    elevation: 2,
  },
  addFriendsText: { fontWeight: "700", letterSpacing: 0.5 },

  statsRow: { marginTop: 18, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  statBox: { width: 120, alignItems: "center" },
  statNumber: { fontSize: 18, fontWeight: "800" },
  statLabel: { marginTop: 2, opacity: 0.8 },
  divider: { width: 1, height: 40, backgroundColor: "#ddd", marginHorizontal: 18 },

  sectionTitle: { marginTop: 22, fontWeight: "700", textAlign: "center" },

  bars: { marginTop: 10 },
  barRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  barLabel: { width: 60, fontSize: 12, opacity: 0.8 },
  barTrack: { flex: 1, height: 10, backgroundColor: "#eee", borderRadius: 999, overflow: "hidden" },
  barFill: { height: 10, backgroundColor: "#7aa889" },
  barValue: { width: 34, textAlign: "right", fontSize: 12, opacity: 0.8 },
});
