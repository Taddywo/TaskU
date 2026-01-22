import { Tabs, router } from "expo-router";
import React from "react";
import { Image, Pressable } from "react-native";

import { HapticTab } from "@/components/haptic-tab";

function HeaderLogo() {
  return (
    <Pressable onPress={() => router.push("/(tabs)")}>
      <Image
        source={require("../../assets/icons/logo.png")}
        style={{ width: 190, height: 60, resizeMode: "contain" }}
      />
    </Pressable>
  );
}

function TabIcon({ source, focused }: { source: any; focused: boolean }) {
  return (
    <Image
      source={source}
      style={{
        width: 26,
        height: 26,
        resizeMode: "contain",
        opacity: focused ? 1 : 0.5,
      }}
    />
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarButton: HapticTab,

        headerShown: true,
        headerTitleAlign: "center",
        headerTitle: () => <HeaderLogo />,
      }}
    >
   {/*  Home / powiadomienia */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require("../../assets/icons/homeicon.png")} focused={focused} />
          ),
        }}
      />

      {/* 1) stoper / timer */}
      <Tabs.Screen
        name="timer"
        options={{
          title: "Timer",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require("../../assets/icons/stopericon.png")} focused={focused} />
          ),
        }}
      />

      {/* 2) lista zadań */}
      <Tabs.Screen
        name="tasks"
        options={{
          title: "Tasks",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require("../../assets/icons/taskicon.png")} focused={focused} />
          ),
        }}
      />
      {/* 3) Pomodoro */}
      <Tabs.Screen
        name="pomodoro"
        options={{
          title: "Pomodoro",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require("../../assets/icons/pomodoroicon.png")} focused={focused} />
          ),
        }}
      />

    

      {/* 4) kalendarz */}
      <Tabs.Screen
        name="calendar"
        options={{
          title: "Calendar",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require("../../assets/icons/calendaricon.png")} focused={focused} />
          ),
        }}
      />

      {/* 5) konto */}
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ focused }) => (
            <TabIcon source={require("../../assets/icons/usericon.png")} focused={focused} />
          ),
        }}
      />

    </Tabs>
  );
}
