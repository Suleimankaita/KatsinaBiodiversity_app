// screens/UserManagement.js
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from "react-native";

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: "1", name: "Bukar", role: "Contributor", banned: false },
    { id: "2", name: "Aisha", role: "Researcher", banned: false },
    { id: "3", name: "Hamza", role: "Moderator", banned: true },
  ]);

  const [search, setSearch] = useState("");

  const toggleBan = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, banned: !u.banned } : u));
  };

  const changeRole = (id, role) => {
    setUsers(users.map(u => u.id === id ? { ...u, role } : u));
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>User Management</Text>

      <TextInput
        placeholder="Search users..."
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>{item.role} {item.banned ? "• BANNED" : ""}</Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#f2f2f2" }]}
                onPress={() => {
                  Alert.prompt(
                    "Change Role",
                    "Enter new role (e.g., Researcher, Contributor)",
                    (text) => changeRole(item.id, text || item.role)
                  );
                }}
              >
                <Text>Role</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, { backgroundColor: item.banned ? "#ffdddd" : "#e6f4ea" }]}
                onPress={() => toggleBan(item.id)}
              >
                <Text>{item.banned ? "Unban" : "Ban"}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 6, padding: 10, marginBottom: 12 },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fafafa",
    borderRadius: 8,
    marginVertical: 6,
  },
  name: { fontSize: 16, fontWeight: "600" },
  meta: { color: "#666", marginTop: 4 },
  actions: { flexDirection: "row", gap: 8 },
  btn: { padding: 8, borderRadius: 6, marginLeft: 8, alignItems: "center" },
});

export default UserManagement;
