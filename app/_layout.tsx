import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import "../global.css";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useFonts({
    Poppins400: require("../assets/fonts/Poppins/Poppins-Regular.ttf"),
    Poppins600: require("../assets/fonts/Poppins/Poppins-SemiBold.ttf"),
    Poppins700: require("../assets/fonts/Poppins/Poppins-Bold.ttf"),
  });

  if (!fontsLoaded) return null;
  return (
    <SafeAreaProvider className="flex-1 bg-blue-700">
      <SafeAreaView edges={["top"]} className="flex-1 bg-neutral-900">
        <StatusBar style="light" backgroundColor="#0d9488" />
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
        </Stack>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
