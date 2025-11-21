// screens/ReportsContributions.js
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
} from "react-native";

const ReportsContributions = () => {
  const [reports, setReports] = useState([
    { id: "1", title: "Wrong species label", by: "Aisha", status: "Pending", details: "Labelled as plant, but it's a shrub." },
    { id: "2", title: "New sighting: Nile Monitor", by: "Bukar", status: "Approved", details: "Seen near river X." },
  ]);
  const [selected, setSelected] = useState(null);

  const approve = (id) => setReports(reports.map(r => r.id === id ? { ...r, status: "Approved" } : r));
  const reject = (id) => setReports(reports.map(r => r.id === id ? { ...r, status: "Rejected" } : r));

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Reports & Contributions</Text>

      <FlatList
        data={reports}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => setSelected(item)}>
            <View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>by {item.by} • {item.status}</Text>
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={styles.smallBtn} onPress={() => approve(item.id)}>
                <Text>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.smallBtn, { backgroundColor: "#ffe6e6" }]} onPress={() => reject(item.id)}>
                <Text>Reject</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      <Modal visible={!!selected} animationType="slide" onRequestClose={() => setSelected(null)}>
        <View style={{ flex: 1, padding: 16 }}>
          <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>{selected?.title}</Text>
          <Text style={{ color: "#555", marginBottom: 12 }}>{selected?.details}</Text>
          <Text style={{ color: "#888", marginBottom: 20 }}>Submitted by: {selected?.by}</Text>

          <TouchableOpacity style={styles.addButton} onPress={() => {
            if (selected) approve(selected.id);
            setSelected(null);
          }}>
            <Text style={{ color: "#fff" }}>Approve</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.addButton, { backgroundColor: "#ccc", marginTop: 8 }]} onPress={() => {
            if (selected) reject(selected.id);
            setSelected(null);
          }}>
            <Text>Reject</Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ marginTop: 12 }} onPress={() => setSelected(null)}>
            <Text style={{ color: "#007bff" }}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  card: {
    padding: 12,
    backgroundColor: "#fafafa",
    borderRadius: 8,
    marginVertical: 6,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: { fontSize: 16, fontWeight: "600" },
  meta: { color: "#666", marginTop: 4 },
  row: { flexDirection: "row" },
  smallBtn: { padding: 8, backgroundColor: "#e6f4ea", borderRadius: 6, marginLeft: 8 },
  addButton: { backgroundColor: "#0a7f42", padding: 14, borderRadius: 8, alignItems: "center" },
});

export default ReportsContributions;
