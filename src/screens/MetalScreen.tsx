import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import Loader from '../components/Loader';
import { fetchLatestMetal, fetchMetalHistory } from '../api/metalprice';
import { MetalData } from '../types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { VictoryLine, VictoryChart, VictoryTheme } from 'victory';

type RootStackParamList = {
  Home: undefined;
  Metal: { symbol: string; name: string };
};
type Props = NativeStackScreenProps<RootStackParamList, 'Metal'>;

export default function MetalScreen({ route, navigation }: Props) {
  const { symbol, name } = route.params;
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<MetalData | null>(null);

  // real history from API
  const [history, setHistory] = useState<{ x: string; y: number }[]>([]);

  const load = useCallback(async () => {
    try {
      setError(null);

      // fetch current price
      const d = await fetchLatestMetal(symbol as any);
      setData(d);

      // fetch 7-day history
      const hist = await fetchMetalHistory(symbol as any);
      setHistory(hist);
    } catch (e: any) {
      setError(e.message || 'Failed to load');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [symbol]);

  useEffect(() => {
    navigation.setOptions({ title: name });
  }, [name, navigation]);

  useEffect(() => {
    load();
  }, [load]);

  useFocusEffect(
    useCallback(() => {
      const id = setInterval(load, 30000);
      return () => clearInterval(id);
    }, [load])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load();
  }, [load]);

  if (loading)
    return (
      <View style={styles.center}>
        <Loader label={`Loading ${name}…`} />
      </View>
    );

  const pricePerGram = data?.priceUSD ? data.priceUSD / 31.1035 : null;
  const pricePerKg = pricePerGram ? pricePerGram * 1000 : null;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      contentContainerStyle={{ padding: 16, gap: 16 }}
    >
      {error ? (
        <Text style={styles.error}>Error: {error}</Text>
      ) : (
        <View style={styles.card}>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.price}>{fmt(data?.priceUSD)} / oz</Text>

          <Text
            style={[
              styles.change,
              data?.change != null && data.change >= 0 ? styles.up : styles.down,
            ]}
          >
            Change: {fmt(data?.change)} ({fmtPct(data?.changePct)})
          </Text>

          <View style={styles.divider} />
          <Text style={styles.sub}>Per gram: {fmt(pricePerGram)}</Text>
          <Text style={styles.sub}>Per kg: {fmt(pricePerKg)}</Text>

          {data?.timestamp && (
            <Text style={styles.timestamp}>
              Updated: {new Date(data.timestamp * 1000).toLocaleString()}
            </Text>
          )}

          {/* Mini Chart */}
          {history.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.chartTitle}>7-Day Trend</Text>
              <VictoryChart theme={VictoryTheme.material}>
                <VictoryLine
                  interpolation="monotoneX"
                  style={{
                    data: {
                      stroke: history[history.length - 1].y >= history[0].y ? "#2e7d32" : "#c62828",
                      strokeWidth: 3,
                    },
                  }}
                  data={history}
                />
              </VictoryChart>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const fmt = (n?: number | null) =>
  n == null
    ? '—'
    : Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2,
      }).format(n);

const fmtPct = (n?: number | null) =>
  n == null ? '—' : `${n.toFixed(2)}%`;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212", // dark background
  },
  center: { flex: 1, justifyContent: "center" },
  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  title: { fontSize: 26, fontWeight: "700", color: "#fff", marginBottom: 12 },
  price: { fontSize: 24, fontWeight: "600", color: "#ffd700" },
  change: { fontSize: 16, fontWeight: "500" },
  up: { color: "#4caf50" },
  down: { color: "#ef5350" },
  sub: { fontSize: 14, color: "#ddd" },
  divider: { height: 1, backgroundColor: "rgba(255,255,255,0.2)", marginVertical: 12 },
  timestamp: { marginTop: 8, fontSize: 12, color: "#aaa" },
  error: { color: "#ff6b6b", fontSize: 16 },
  chartTitle: { fontSize: 16, fontWeight: "600", color: "#fff", marginBottom: 8 },
});
