import { AuthProvider as Auth } from "@/hooks/useAuths";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider, Provider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Auth>
        <PaperProvider>
          <SafeAreaProvider>
            <Provider>
              <Stack screenOptions={{
                headerShown: false
              }}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              </Stack>
            </Provider>
          </SafeAreaProvider>
        </PaperProvider>
      </Auth>
    </GestureHandlerRootView>


  );
}
