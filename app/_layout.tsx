import { Stack } from "expo-router";
import "../global.css";
export default function RootLayout() {
  return (
    <Stack screenOptions={{
      headerTitleAlign: 'center',
      headerTransparent: true,
      headerTintColor: '#fff',
    }}>
      <Stack.Screen name="index" options={{
        headerShown: false
      }} />

      <Stack.Screen name="homescreen" options={{
        headerShown: false
      }} />
      <Stack.Screen name="deposite" options={{
        title: 'Deposite'
      }} />

      <Stack.Screen name="market" options={{
        title: 'Market'
      }} />

      <Stack.Screen name="login" options={{
        headerShown: false
      }} />

      <Stack.Screen name="sign" options={{
        headerShown: false
      }} />
       <Stack.Screen name="dashboard" options={{
        headerShown: false
      }} />
    </Stack>
  );
}
