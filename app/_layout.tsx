import { Stack } from "expo-router";
import "../global.css";
import { StatusBar } from "expo-status-bar";
const isLoggedIn=true;

export default function RootLayout() {
  return (
    <>
    <StatusBar style="auto" />
      <Stack>
          <Stack.Screen name="welcome" options={{headerShown:false}}/>
          <Stack.Screen name="signup" options={{headerShown:false}}/>
          <Stack.Screen name="singin" options={{headerShown:false}}/>
      </Stack>
    </>
  );
}
