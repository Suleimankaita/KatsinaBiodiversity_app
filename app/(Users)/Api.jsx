// screens/APIDataAccess.js
import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, Alert } from "react-native";

const APIDataAccess = () => {
  const [keys, setKeys] = useState([
    { id: "1", name: "Researcher Key", key: "abcd-efgh-1234", active: true },
  ]);
  const [name, setName] = useState("");

  const createKey = () => {
    if (!name) return;
    const newKey = { id: Math.random().toString(), name, key: Math.random().toString(36).slice(2, 10), active: true };
    setKeys([newKey, ...keys]);
    setName("");
  };

  const revoke = (id) => setKeys(keys.map(k => k.id === id ? { ...k, active: false } : k));

  return (
    <View style={styles.container}>
      <Text style={styles.header}>API & Data Access</Text>

      <TextInput placeholder="Key name (e.g., Researcher Key)" value={name} onChangeText={setName} style={styles.input} />
      <TouchableOpacity style={styles.addButton} onPress={createKey}><Text style={{color:"#fff"}}>Create API Key</Text></TouchableOpacity>

      <FlatList
        data={keys}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={{ fontWeight: "700" }}>{item.name}</Text>
              <Text style={{ color: "#666" }}>{item.key}</Text>
            </View>
            <TouchableOpacity style={{ backgroundColor: item.active ? "#e6f4ea" : "#ffe6e6", padding: 8, borderRadius: 6 }} onPress={() => {
              revoke(item.id); Alert.alert("Key revoked (stub)");
            }}>
              <Text>{item.active ? "Revoke" : "Revoked"}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 6, padding: 10, marginBottom: 8 },
  addButton: { backgroundColor: "#0a7f42", padding: 12, borderRadius: 8, alignItems: "center", marginBottom: 12 },
  card: { padding: 12, backgroundColor: "#fafafa", borderRadius: 8, marginVertical: 6, flexDirection: "row", justifyContent: "space-between" },
});

export default APIDataAccess;
