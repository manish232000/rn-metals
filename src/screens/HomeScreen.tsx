import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  ListRenderItem,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { METALS, Metal, MetalSymbol } from "../types";
import Loader from "../components/Loader";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type RootStackParamList = {
  Home: undefined;
  Metal: { symbol: MetalSymbol; name: string };
};
type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const [loadingSymbol, setLoadingSymbol] = useState<MetalSymbol | null>(null);

  // icon mapping per metal
  const metalIcons: Record<MetalSymbol, keyof typeof MaterialCommunityIcons.glyphMap> = {
    gold: "gold",
    silver: "silverware",
    platinum: "diamond-stone",
    palladium: "circle-slice-8",
  };

  const renderItem: ListRenderItem<Metal> = ({ item }) => {
    const isLoading = loadingSymbol === item.symbol;

    return (
      <Pressable
        onPress={() => {
          setLoadingSymbol(item.symbol);
          setTimeout(() => {
            navigation.navigate("Metal", {
              symbol: item.symbol,
              name: item.name,
            });
            setLoadingSymbol(null);
          }, 200);
        }}
        android_ripple={{ color: "rgba(0,0,0,0.08)", borderless: false }}
        style={({ pressed }: { pressed: boolean }) => [
          styles.card,
          { transform: [{ scale: pressed ? 0.97 : 1 }] },
        ]}
      >
        <LinearGradient
          colors={["#ffffff", "#fdf3e7"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardBg}
        >
          <View style={styles.row}>
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons
                name={metalIcons[item.symbol]}
                size={28}
                color={item.symbol === "gold" ? "#FFD700" : item.symbol === "silver" ? "#aaa" : "#333"}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.sub}>Tap to see live price & details</Text>
            </View>
            {isLoading ? <Loader /> : <Text style={styles.chev}>›</Text>}
          </View>
        </LinearGradient>
      </Pressable>
    );
  };

  return (
    <LinearGradient colors={["#f6d365", "#fda085"]} style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.h1}>💰 Precious Metals</Text>
        <FlatList
          data={METALS}
          keyExtractor={(item: { symbol: any; }) => item.symbol}
          contentContainerStyle={{ gap: 16, paddingBottom: 32 }}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 32 },
  h1: {
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 20,
    color: "#fff",
    textAlign: "center",
  },
  card: {
    borderRadius: 18,
    overflow: "hidden", // needed for ripple + gradient
    elevation: 4,
  },
  cardBg: {
    padding: 18,
    borderRadius: 18,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFF3D6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  cardTitle: { fontSize: 20, fontWeight: "700", color: "#333" },
  chev: { fontSize: 28, opacity: 0.4 },
  sub: { marginTop: 4, fontSize: 13, color: "#666" },
});
