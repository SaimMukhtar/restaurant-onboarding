import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: {
          display: 'none', // Hide the default tab bar completely
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="onboarding1"
        options={{
          href: null, // Hide from tab bar but allow navigation
        }}
      />
      <Tabs.Screen
        name="onboarding2"
        options={{
          href: null, // Hide from tab bar but allow navigation
        }}
      />
      <Tabs.Screen
        name="onboarding3"
        options={{
          href: null, // Hide from tab bar but allow navigation
        }}
      />
      <Tabs.Screen
        name="login"
        options={{
          href: null, // Hide from tab bar but allow navigation
        }}
      />
      <Tabs.Screen
        name="register"
        options={{
          href: null, // Hide from tab bar but allow navigation
        }}
      />
      <Tabs.Screen
        name="home"
        options={{
          href: null, // Hide from tab bar but allow navigation
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          href: null, // Hide from tab bar but allow navigation
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
