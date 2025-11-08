import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Stack } from 'expo-router';
import { MoonStarIcon, SunIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import * as React from 'react';
import { View } from 'react-native';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

const SCREEN_OPTIONS = {
  title: 'Flint - Bible AI',
  headerTransparent: true,
  headerRight: () => <ThemeToggle />,
};

export default function Screen() {
  const { colorScheme } = useColorScheme();
  // Test Convex connection
  const message = useQuery(api.messages.list);

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1 items-center justify-center gap-8 p-4">
        <View className="gap-4 p-4">
          <Text className="text-center text-3xl font-bold">
            Welcome to Flint 📖
          </Text>
          <Text className="text-center text-lg text-muted-foreground">
            Your AI-powered Bible companion
          </Text>

          {/* Convex Connection Test */}
          <View className="mt-8 rounded-lg border border-border bg-card p-4">
            <Text className="text-sm font-medium mb-2">Backend Status:</Text>
            <Text className="text-sm text-muted-foreground">
              {message ?? 'Connecting to Convex...'}
            </Text>
          </View>

          <View className="mt-8">
            <Text className="text-center text-sm text-muted-foreground">
              Stack: Expo + Convex + React Native Reusables
            </Text>
          </View>
        </View>
      </View>
    </>
  );
}

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <Button
      onPressIn={toggleColorScheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 rounded-full web:mx-4">
      <Icon as={THEME_ICONS[colorScheme ?? 'light']} className="size-5" />
    </Button>
  );
}
