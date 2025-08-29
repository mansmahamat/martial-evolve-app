import { Box, Text } from '@/components/ui';
import { Stack } from 'expo-router';


export default function ProtectedLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}>
        
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
