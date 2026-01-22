import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, Pressable, Vibration } from "react-native";

// --- KOMPONENT: STOPER ---
function StopwatchView() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 30);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const handleStartStop = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      startTimeRef.current = Date.now() - time;
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);

    return (
      `${minutes < 10 ? "0" : ""}${minutes}:` +
      `${seconds < 10 ? "0" : ""}${seconds}:` +
      `${centiseconds < 10 ? "0" : ""}${centiseconds}`
    );
  };

  return (
    <View style={styles.subContainer}>
      <Text style={styles.timerDisplay}>{formatTime(time)}</Text>
      <View style={styles.buttonsRow}>
        <Pressable style={[styles.btn, isRunning ? styles.btnStop : styles.btnStart]} onPress={handleStartStop}>
          <Text style={styles.btnText}>{isRunning ? "STOP" : "START"}</Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.btnReset]} onPress={handleReset}>
          <Text style={styles.btnText}>RESET</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Minutnik
function TimerView() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);

  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isSetupMode, setIsSetupMode] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setIsSetupMode(true);
      Vibration.vibrate([500, 500, 500]);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isRunning, timeLeft]);

  const startTimer = () => {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    if (totalSeconds === 0) return;
    setTimeLeft(totalSeconds);
    setIsSetupMode(false);
    setIsRunning(true);
  };

  const stopTimer = () => setIsRunning(false);
  const resumeTimer = () => setIsRunning(true);

  const resetTimer = () => {
    setIsRunning(false);
    setIsSetupMode(true);
  };

  const adjust = (type: 'h' | 'm' | 's', val: number) => {
    if (type === 'h') setHours(h => Math.max(0, h + val));
    if (type === 'm') setMinutes(m => {
      const newVal = m + val;
      if (newVal > 59) return 0;
      if (newVal < 0) return 59;
      return newVal;
    });
    if (type === 's') setSeconds(s => {
      const newVal = s + val;
      if (newVal > 59) return 0;
      if (newVal < 0) return 59;
      return newVal;
    });
  };

  const formatCountdown = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${h < 10 ? "0" : ""}${h}:${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  };

  if (isSetupMode) {
    return (
      <View style={styles.subContainer}>
        <View style={styles.pickerContainer}>
          <View style={styles.pickerColumn}>
            <Pressable onPress={() => adjust('h', 1)}><Text style={styles.arrow}>▲</Text></Pressable>
            <Text style={styles.pickerVal}>{hours < 10 ? `0${hours}` : hours}</Text>
            <Text style={styles.pickerLabel}>godz</Text>
            <Pressable onPress={() => adjust('h', -1)}><Text style={styles.arrow}>▼</Text></Pressable>
          </View>
          <Text style={styles.colon}>:</Text>
          <View style={styles.pickerColumn}>
            <Pressable onPress={() => adjust('m', 1)}><Text style={styles.arrow}>▲</Text></Pressable>
            <Text style={styles.pickerVal}>{minutes < 10 ? `0${minutes}` : minutes}</Text>
            <Text style={styles.pickerLabel}>min</Text>
            <Pressable onPress={() => adjust('m', -1)}><Text style={styles.arrow}>▼</Text></Pressable>
          </View>
          <Text style={styles.colon}>:</Text>
          <View style={styles.pickerColumn}>
            <Pressable onPress={() => adjust('s', 1)}><Text style={styles.arrow}>▲</Text></Pressable>
            <Text style={styles.pickerVal}>{seconds < 10 ? `0${seconds}` : seconds}</Text>
            <Text style={styles.pickerLabel}>sek</Text>
            <Pressable onPress={() => adjust('s', -1)}><Text style={styles.arrow}>▼</Text></Pressable>
          </View>
        </View>
        <Pressable style={[styles.btn, styles.btnStart, { marginTop: 30 }]} onPress={startTimer}>
          <Text style={styles.btnText}>URUCHOM</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.subContainer}>
      <Text style={styles.timerDisplay}>{formatCountdown(timeLeft)}</Text>
      <View style={styles.buttonsRow}>
        {isRunning ? (
          <Pressable style={[styles.btn, styles.btnStop]} onPress={stopTimer}>
            <Text style={styles.btnText}>PAUZA</Text>
          </Pressable>
        ) : (
          <Pressable style={[styles.btn, styles.btnStart]} onPress={resumeTimer}>
            <Text style={styles.btnText}>WZNÓW</Text>
          </Pressable>
        )}
        <Pressable style={[styles.btn, styles.btnReset]} onPress={resetTimer}>
          <Text style={styles.btnText}>ZMIEŃ</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Główny ekran
export default function TimerScreen() {
  const [activeTab, setActiveTab] = useState<'stopwatch' | 'timer'>('stopwatch');

  return (
    <View style={styles.page}>
      <View style={styles.toggleContainer}>
        <Pressable style={[styles.toggleBtn, activeTab === 'stopwatch' && styles.toggleBtnActive]} onPress={() => setActiveTab('stopwatch')}>
          <Text style={[styles.toggleText, activeTab === 'stopwatch' && styles.toggleTextActive]}>STOPER</Text>
        </Pressable>
        <Pressable style={[styles.toggleBtn, activeTab === 'timer' && styles.toggleBtnActive]} onPress={() => setActiveTab('timer')}>
          <Text style={[styles.toggleText, activeTab === 'timer' && styles.toggleTextActive]}>MINUTNIK</Text>
        </Pressable>
      </View>

      <View style={styles.panel}>
        {activeTab === 'stopwatch' ? <StopwatchView /> : <TimerView />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#fff", padding: 14, alignItems: "center", paddingTop: 20 },
  toggleContainer: { flexDirection: "row", backgroundColor: "#f0f0f0", borderRadius: 25, padding: 4, width: "90%", marginBottom: 20 },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 20 },
  toggleBtnActive: { backgroundColor: "#fff", elevation: 2, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 2 },
  toggleText: { fontWeight: "600", color: "#999" },
  toggleTextActive: { color: "#e7b3b3", fontWeight: "bold" },
  panel: { width: "100%", borderWidth: 1, borderColor: "#e7b3b3", padding: 20, alignItems: "center", borderRadius: 12, backgroundColor: "#fff", minHeight: 300, justifyContent: 'center' },
  subContainer: { width: '100%', alignItems: 'center' },
  timerDisplay: { fontSize: 60, fontWeight: "300", fontVariant: ["tabular-nums"], marginBottom: 30, color: "#333" },
  buttonsRow: { flexDirection: 'row', gap: 15 },
  btn: { paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, minWidth: 100, alignItems: "center" },
  btnStart: { backgroundColor: "#4CAF50" },
  btnStop: { backgroundColor: "#E53935" },
  btnReset: { backgroundColor: "#757575" },
  btnText: { color: "#fff", fontWeight: "bold" },

  pickerContainer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pickerColumn: { alignItems: 'center' },
  pickerVal: { fontSize: 40, fontWeight: 'bold', color: "#333", marginVertical: 5 },
  pickerLabel: { fontSize: 12, color: '#999', textTransform: 'uppercase' },
  arrow: { fontSize: 24, padding: 5, color: "#e7b3b3" },
  colon: { fontSize: 40, fontWeight: 'bold', color: '#ccc', paddingBottom: 20 }
});