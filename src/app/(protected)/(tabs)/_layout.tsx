import { Tabs } from 'expo-router';
import React from 'react';

import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import { Calendar, ChartBar, HomeIcon, Sparkle, User } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { i18n } from '@/i18n';

export default function TabLayout() {
  const { isDark } = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: isDark ? '#fff' : '#2a1065',
        headerShown: false,
        tabBarStyle: { backgroundColor: isDark ? '#2a1065' : '#fff' },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: i18n.t('home.tab_label'),
          tabBarIcon: ({ color }) => (
            <TabBarIcon icon={HomeIcon} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: "Activity",
          tabBarIcon: ({ color }) => (
            <TabBarIcon icon={Calendar} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
        title: "Stats",
        tabBarIcon: ({ color }) => (
            <TabBarIcon icon={ChartBar} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: i18n.t('profile.tab_label'),
          tabBarIcon: ({ color }) => <TabBarIcon icon={User} color={color} />,
        }}
      />
      <Tabs.Screen
        name="training-session/[id]"
        options={{
          href: null,
        }}
      />



      <Tabs.Screen
        name="team/[id]/feed"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
