// screens/HabitatManagement.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const HabitatManagement = () => {
  const [habitats, setHabitats] = useState([
    { id: "1", name: "Savannah", region: "Southern Katsina" },
    { id: "2", name: "Wetlands", region: "North Katsina" },
  ]);
  const [name, setName] = useState("");
  const [region, setRegion] = useState("");

  const addHabitat = () => {
    if (name.trim() === "" || region.trim() === "") return;
    setHabitats([...habitats, { id: Math.random().toString(), name, region }]);
    setName("");
    setRegion("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Habitat Management</Text>
      <FlatList
        data={habitats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>{item.region}</Text>
          </View>
        )}
      />

      <TextInput
        placeholder="Habitat Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Region"
        value={region}
        onChangeText={setRegion}
        style={styles.input}
      />

      <TouchableOpacity style={styles.addButton} onPress={addHabitat}>
        <Text style={styles.addText}>+ Add Habitat</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  card: {
    padding: 14,
    marginVertical: 6,
    backgroundColor: "#f2f2f2",
    borderRadius: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 12,
    marginVertical: 6,
  },
  addButton: {
    marginTop: 12,
    backgroundColor: "#0a7f42",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  addText: { color: "#fff", fontWeight: "bold" },
});

export default HabitatManagement;
