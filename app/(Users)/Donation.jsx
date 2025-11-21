// screens/DonationsSponsorship.js
import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput } from "react-native";

const DonationsSponsorship = () => {
  const [donations, setDonations] = useState([
    { id: "1", donor: "NGO A", amount: 5000, project: "Reforestation" },
    { id: "2", donor: "Company B", amount: 20000, project: "Research Grant" },
  ]);
  const [donor, setDonor] = useState(""); const [amount, setAmount] = useState(""); const [project, setProject] = useState("");

  const add = () => {
    if (!donor || !amount) return;
    setDonations([...donations, { id: Math.random().toString(), donor, amount: Number(amount), project }]);
    setDonor(""); setAmount(""); setProject("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Donations & Sponsorship</Text>

      <FlatList
        data={donations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={{ fontWeight: "700" }}>{item.donor}</Text>
            <Text style={{ color: "#666" }}>₦{item.amount} • {item.project || "General"}</Text>
          </View>
        )}
      />

      <TextInput placeholder="Donor" value={donor} onChangeText={setDonor} style={styles.input} />
      <TextInput placeholder="Amount" value={amount} onChangeText={setAmount} style={styles.input} keyboardType="numeric" />
      <TextInput placeholder="Project (optional)" value={project} onChangeText={setProject} style={styles.input} />

      <TouchableOpacity style={styles.addButton} onPress={add}>
        <Text style={{ color: "#fff" }}>Add Donation</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  card: { padding: 12, backgroundColor: "#fafafa", borderRadius: 8, marginVertical: 6 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 6, padding: 10, marginTop: 8 },
  addButton: { marginTop: 12, backgroundColor: "#0a7f42", padding: 12, borderRadius: 8, alignItems: "center" },
});

export default DonationsSponsorship;
