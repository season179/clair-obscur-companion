import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors } from "../lib/theme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.textBright,
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Clair Obscur",
          }}
        />
        <Stack.Screen
          name="processing"
          options={{
            title: "Analyzing...",
            headerBackVisible: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="results"
          options={{
            title: "Suggestions",
          }}
        />
        <Stack.Screen
          name="error"
          options={{
            title: "Error",
          }}
        />
      </Stack>
    </>
  );
}
