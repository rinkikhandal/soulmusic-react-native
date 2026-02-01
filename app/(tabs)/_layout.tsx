import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Tabs } from "expo-router";
import React from "react";
import { Image, View } from "react-native";
import colors from "tailwindcss/colors";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "white",
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: "black",
          height: 80,
          paddingTop: 10,
          borderTopColor: colors.neutral[600],
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
          tabBarLabelStyle: {
            paddingTop: 5,
          },
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paperplane.fill" color={color} />
          ),
          tabBarLabelStyle: {
            paddingTop: 5,
          },
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <View className="w-10 h-10 rounded-full">
              <Image
                source={require("@assets/images/background.jpg")}
                className="w-10 h-10 rounded-full border border-neutral-400"
                resizeMode="cover"
              />
            </View>
          ),
          tabBarLabelStyle: {
            paddingTop: 5,
          },
        }}
      />
    </Tabs>
  );
}
