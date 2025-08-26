import React from 'react';
import { ActivityIndicator, View, Text } from 'react-native';

export default function Loader({ label }: { label?: string }) {
  return (
    <View style={{ alignItems: 'center', padding: 12 }}>
      <ActivityIndicator size="small" />
      {label ? <Text style={{ marginTop: 6, opacity: 0.7 }}>{label}</Text> : null}
    </View>
  );
}
