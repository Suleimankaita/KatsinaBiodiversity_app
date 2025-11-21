// screens/AnalyticsInsights.js
import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const AnalyticsInsights = () => {
  const stats = [
    { key: "Hotspots", value: "Dutse, Malumfashi" },
    { key: "New Species This Year", value: 12 },
    { key: "Endangered Count", value: 7 },
  ];

  // Placeholder charts would be replaced with a chart library (e.g., react-native-chart-kit)
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Analytics & Insights</Text>

      <FlatList
        data={stats}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.k}>{item.key}</Text>
            <Text style={styles.v}>{item.value}</Text>
          </View>
        )}
      />

      <View style={styles.card}>
        <Text style={{ fontWeight: "700", marginBottom: 8 }}>Species Distribution (mock)</Text>
        <Text style={{ color: "#666" }}>[Insert pie chart / map here]</Text>
      </View>

      <View style={styles.card}>
        <Text style={{ fontWeight: "700", marginBottom: 8 }}>Trends</Text>
        <Text style={{ color: "#666" }}>[Insert line chart showing trends over time]</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  card: { padding: 14, backgroundColor: "#fafafa", borderRadius: 8, marginVertical: 8 },
  k: { color: "#333", fontWeight: "600" },
  v: { color: "#666", marginTop: 6 },
});

export default AnalyticsInsights;
