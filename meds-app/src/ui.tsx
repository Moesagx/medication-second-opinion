import React from 'react';
import { View } from 'react-native';
import { Searchbar, List, Button, TextInput, Text, Card, useTheme, Divider } from 'react-native-paper';

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const theme = useTheme();
  return (
    <View style={{ padding: 16 }}>
      <Text variant="titleMedium" style={{ marginBottom: 8, color: theme.colors.primary }}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export function Spacer({ size = 12 }: { size?: number }) {
  return <View style={{ height: size }} />;
}
