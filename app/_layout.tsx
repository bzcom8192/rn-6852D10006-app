import {
  Kanit_400Regular,
  Kanit_600SemiBold,
  Kanit_700Bold,
  useFonts,
} from "@expo-google-fonts/kanit";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  //------------------------------------------------
  const [fontsLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
    Kanit_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }
  //------------------------------------------------

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="taxi_fare" options={{
        headerShown: true,
        title: "Taxi Fare Calculator",
        headerStyle: {
          backgroundColor: "#e6c42c",
        },
        headerTitleStyle: {
          fontFamily: "Kanit_700Bold",
          color: "#fff",
        },
        headerTitleAlign: "center",
      }} />
    </Stack>
  );
}
