import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="store/[id]"
          options={{
            headerShown: true,
            title: '',
            headerTransparent: true,
            headerBackTitle: 'Retour',
          }}
        />
        <Stack.Screen
          name="checkout/[bagId]"
          options={{
            headerShown: true,
            title: 'Confirmer la reservation',
            headerBackTitle: 'Retour',
          }}
        />
        <Stack.Screen
          name="business/dashboard"
          options={{
            headerShown: true,
            title: 'Tableau de bord',
            headerBackTitle: 'Retour',
          }}
        />
      </Stack>
    </>
  );
}
