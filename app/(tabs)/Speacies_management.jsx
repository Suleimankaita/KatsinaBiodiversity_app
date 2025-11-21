// screens/SpeciesManagement.js
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

const SpeciesManagement = () => {
  const [species, setSpecies] = useState([
    { id: "1", name: "Mora Tree", category: "Plant" },
    { id: "2", name: "Blue Crane", category: "Bird" },
    { id: "3", name: "African Elephant", category: "Mammal" },
    { id: "4", name: "Crocodile", category: "Reptile" },
  ]);

  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Plant");

  const addSpecies = () => {
    if (newName.trim() === "") return;

    const newItem = {
      id: Math.random().toString(),
      name: newName,
      category: newCategory,
    };

    setSpecies([...species, newItem]);
    setNewName("");
    setNewCategory("Plant");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Species Management</Text>

      <FlatList
        data={species}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.category}>{item.category}</Text>
          </View>
        )}
      />

      <TextInput
        placeholder="Enter species name"
        value={newName}
        onChangeText={setNewName}
        style={styles.input}
      />

      <Picker
        selectedValue={newCategory}
        onValueChange={(itemValue) => setNewCategory(itemValue)}
        style={styles.input}
      >
        <Picker.Item label="Plant" value="Plant" />
        <Picker.Item label="Bird" value="Bird" />
        <Picker.Item label="Mammal" value="Mammal" />
        <Picker.Item label="Reptile" value="Reptile" />
        <Picker.Item label="Amphibian" value="Amphibian" />
        <Picker.Item label="Insect" value="Insect" />
      </Picker>

      <TouchableOpacity style={styles.addButton} onPress={addSpecies}>
        <Text style={styles.addText}>+ Add Species</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    marginVertical: 6,
    backgroundColor: "#f2f2f2",
    borderRadius: 6,
  },
  name: { fontSize: 16, fontWeight: "600" },
  category: { fontSize: 14, color: "#555" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 12,
    marginVertical: 6,
    fontSize: 14,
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

export default SpeciesManagement;
