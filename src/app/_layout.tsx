import '../global.css';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { SessionProvider } from '@/provider/SessionProvider';
import { RevenueCatProvider } from '@/provider/RevenueCatProvider';
import { useDeepLink } from '@/hooks/useDeepLink';
import { initializeOneSignal } from '@/lib/one-signal';
import { ThemeProvider } from "@/provider/ThemeProvider";
import '../sentry';
import { ConditionalPostHogProvider } from '@/provider/ConditionalPostHogProvider';
import '../i18n'
import { KeyboardProvider } from "react-native-keyboard-controller";
import { Spinner } from '@/components/ui/spinner';
import { Box } from '@/components/ui';

export {
  ErrorBoundary,
} from 'expo-router';

// Prevent the splash screen from auto-hiding before asset loading is complete.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useDeepLink();
  const [queryClient] = useState(() => new QueryClient());

  const [loaded] = useFonts({
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-require-imports
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    void initializeOneSignal();
  }, []);

  useEffect(() => {
    if (loaded) {
      void SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return (
      <Box className="flex-1 justify-center items-center">
        <Spinner size="large" color="$gray500" />
      </Box>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* <RevenueCatProvider> */}
        <ConditionalPostHogProvider>
          <SessionProvider>
            <QueryClientProvider client={queryClient}>
              <KeyboardProvider>
                <ThemeProvider>
                  <Slot />
                </ThemeProvider>
              </KeyboardProvider>
            </QueryClientProvider>
          </SessionProvider>
        </ConditionalPostHogProvider>
      {/* </RevenueCatProvider> */}
    </GestureHandlerRootView>
  );
}
