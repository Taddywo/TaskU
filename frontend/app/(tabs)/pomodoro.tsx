import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Pressable, Vibration } from "react-native";

// KONFIGURACJA CZASÓW (w sekundach)
const WORK_TIME = 25 * 60;       // 25 minut
const SHORT_BREAK = 5 * 60;      // 5 minut
const LONG_BREAK = 15 * 60;      // 15 minut

export default function PomodoroScreen() {
  const [mode, setMode] = useState<"work" | "short_break" | "long_break">("work");
  const [secondsLeft, setSecondsLeft] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  
  // Licznik do logiki przerw (resetuje się po 4)
  const [completedCycles, setCompletedCycles] = useState(0); 
  
  // Całkowity licznik dzienny
  const [dailyTotal, setDailyTotal] = useState(0);

  // --- LOGIKA TIMERA ---
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      handleTimerComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, secondsLeft]);

  const handleTimerComplete = () => {
    setIsActive(false);
    Vibration.vibrate(); 

    if (mode === "work") {
      const newCycles = completedCycles + 1;
      setCompletedCycles(newCycles);
      
      setDailyTotal(prev => prev + 1);

      if (newCycles > 0 && newCycles % 4 === 0) {
        setMode("long_break");
        setSecondsLeft(LONG_BREAK);
      } else {
        setMode("short_break");
        setSecondsLeft(SHORT_BREAK);
      }
    } else {
      setMode("work");
      setSecondsLeft(WORK_TIME);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setMode("work");
    setSecondsLeft(WORK_TIME);
    setCompletedCycles(0);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const getStatusText = () => {
    if (mode === "work") return "CZAS PRACY";
    if (mode === "short_break") return "KRÓTKA PRZERWA";
    return "DŁUGA PRZERWA"; 
  };

  const getPomidorWord = (count: number) => {
    if (count === 1) return "pomidor";
    
    const mod10 = count % 10;
    const mod100 = count % 100;

    if ((mod10 === 2 || mod10 === 3 || mod10 === 4) && (mod100 < 10 || mod100 > 20)) {
      return "pomidory";
    }
    
    return "pomidorów";
  };

  const currentCycleDisplay = (completedCycles % 4) + 1;

  return (
    <View style={styles.page}>
      <View style={styles.panel}>
        
        {/* NAGŁÓWEK */}
        <Text style={styles.statusText}>{getStatusText()}</Text>

        {/* INFO O CYKLACH */}
        <Text style={styles.cycleText}>
           Seria: {mode === 'work' ? currentCycleDisplay : completedCycles % 4} / 4
        </Text>

        {/* ZEGAR */}
        <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>

        {/* LICZNIK DZIENNY Z ODMIANĄ */}
        <View style={styles.dailyContainer}>
          <Text style={styles.dailyLabel}>DZISIAJ:</Text>
          <Text style={styles.dailyValue}>{dailyTotal}</Text>
          <Text style={styles.dailySub}>{getPomidorWord(dailyTotal)}</Text>
        </View>

        {/* PRZYCISKI START / RESET */}
        <View style={styles.buttonsContainer}>
          <Pressable 
            onPress={toggleTimer} 
            style={[styles.button, isActive ? styles.stopButton : styles.startButton]}
          >
            <Text style={styles.buttonText}>
              {isActive ? "PAUZA" : "START"}
            </Text>
          </Pressable>

          <Pressable onPress={resetTimer} style={[styles.button, styles.resetButton]}>
            <Text style={styles.buttonText}>RESET</Text>
          </Pressable>
        </View>

        {/* PRZYCISK SKIP (DEMO) */}
        <Pressable onPress={handleTimerComplete} style={styles.skipButton}>
           <Text style={styles.skipText}>⏭ POMIŃ (DEMO)</Text>
        </Pressable>

        {/* PODPOWIEDŹ */}
        <Text style={styles.centerText}>
          {mode === "work" 
            ? "Pracuj w skupieniu." 
            : mode === "long_break" 
              ? "Długa przerwa (15 min)." 
              : "Krótka przerwa (5 min)."}
        </Text>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { 
    flex: 1, 
    backgroundColor: "#fff", 
    padding: 14, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  panel: { 
    width: "100%", 
    borderWidth: 1, 
    borderColor: "#e7b3b3", 
    padding: 20, 
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#444",
    marginBottom: 5,
    textTransform: "uppercase",
  },
  cycleText: {
    fontSize: 14,
    color: "#888",
    fontWeight: "600",
    marginBottom: 5,
  },
  timerText: {
    fontSize: 72, 
    fontWeight: "300",
    color: "#222",
    marginVertical: 5,
    fontVariant: ["tabular-nums"], 
  },
  dailyContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
    marginBottom: 20,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },
  dailyLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#666",
  },
  dailyValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#E53935", 
  },
  dailySub: {
    fontSize: 12,
    color: "#666",
  },
  centerText: { 
    marginTop: 20, 
    textAlign: "center",
    color: "#888",
    fontSize: 14,
    fontStyle: "italic"
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 15,
    marginTop: 5,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 110,
    alignItems: "center",
  },
  startButton: { backgroundColor: "#4CAF50" },
  stopButton: { backgroundColor: "#E53935" },
  resetButton: { backgroundColor: "#757575" },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  skipButton: {
    marginTop: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 20,
    backgroundColor: "#f9f9f9"
  },
  skipText: {
    color: "#2196F3", 
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  }
});