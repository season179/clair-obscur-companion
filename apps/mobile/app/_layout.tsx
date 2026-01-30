import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#1a1a2e",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "#1a1a2e",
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
