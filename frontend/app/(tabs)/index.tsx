import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Image } from "react-native";

const ICON_DONE = require("../../assets/icons/done.png");
const ICON_TODO = require("../../assets/icons/notdone.png");


const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

type Dashboard = {
  upcomingEvents: { id: number; title: string; startAt: string; endAt: string }[];
  tasks: { id: number; title: string; isDone: boolean; dueAt: string | null }[];
  news: { id: number; text: string; publishedAt: string } | null;
};

// TODO: wstaw IP laptopa z ipconfig (IPv4)
const API_BASE = process.env.EXPO_PUBLIC_API_URL;
if (!API_BASE) throw new Error("Brak EXPO_PUBLIC_API_URL w .env");

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Dashboard | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`${API_BASE}/api/dashboard`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = (await res.json()) as Dashboard;
        setData(json);
      } catch (e: any) {
        setError(e?.message ?? "Nie udało się pobrać danych");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.panel}>
        {loading && <Text style={styles.centerText}>Ładowanie...</Text>}
        {!loading && error && <Text style={styles.centerText}>Błąd: {error}</Text>}

        {!loading && !error && (
          <>
            <Text style={styles.sectionTitle}>Nadchodzące wydarzenia:</Text>
            {!data || data.upcomingEvents.length === 0 ? (
              <Text style={styles.centerText}>Brak</Text>
            ) : (
              data.upcomingEvents.map((e) => (
               <Text key={e.id} style={styles.centerText}>
               {fmtTime(e.startAt)} - {fmtTime(e.endAt)}    {e.title}
              </Text>
              ))
            )}

            <Text style={[styles.sectionTitle, { marginTop: 18 }]}>Lista zadań</Text>
            {!data || data.tasks.length === 0 ? (
              <Text style={styles.centerText}>Brak</Text>
            ) : (
              data.tasks.map((t) => (
  <View key={t.id} style={styles.taskRow}>
    <Image source={t.isDone ? ICON_DONE : ICON_TODO} style={styles.taskIcon} />
    <Text style={styles.taskText}>{t.title}</Text>
  </View>
              ))
            )}

            <Text style={[styles.sectionTitle, { marginTop: 18 }]}>Co nowego w TaskU?</Text>
            {!data || !data.news ? (
              <Text style={styles.centerText}>Brak</Text>
            ) : (
              <View style={styles.newsItem}>
                <Text numberOfLines={3}>{data.news.text}</Text>
              </View>
            )}
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, backgroundColor: "#fff", padding: 14, alignItems: "center" },
  panel: { width: "100%", borderWidth: 1, borderColor: "#e7b3b3", padding: 14, minHeight: 520 },
  sectionTitle: { fontSize: 14, fontWeight: "600", textAlign: "center" },
  centerText: { marginTop: 6, textAlign: "center" },
  newsItem: { marginTop: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: "#eee" },
  newsTitle: { fontWeight: "700" },
  taskRow: { marginTop: 6, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
taskIcon: { width: 20, height: 20, resizeMode: "contain" },
taskText: { textAlign: "center" },

});


