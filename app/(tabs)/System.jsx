// screens/SystemSettings.js
import React, { useState } from "react";
import { View, Text, Switch, StyleSheet, TextInput, TouchableOpacity } from "react-native";

const SystemSettings = () => {
  const [dark, setDark] = useState(false);
  const [siteName, setSiteName] = useState("Katsina Biodiversity");
  const [contactEmail, setContactEmail] = useState("admin@katsina-bio.org");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>System Settings</Text>

      <View style={styles.row}>
        <Text>Dark Mode</Text>
        <Switch value={dark} onValueChange={setDark} />
      </View>

      <Text style={{ marginTop: 12 }}>Site Name</Text>
      <TextInput value={siteName} onChangeText={setSiteName} style={styles.input} />

      <Text style={{ marginTop: 12 }}>Contact Email</Text>
      <TextInput value={contactEmail} onChangeText={setContactEmail} style={styles.input} />

      <TouchableOpacity style={styles.saveBtn} onPress={() => alert("Settings saved (stub)")}>
        <Text style={{ color: "#fff" }}>Save Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 6, padding: 10 },
  saveBtn: { marginTop: 20, backgroundColor: "#0a7f42", padding: 12, borderRadius: 8, alignItems: "center" },
});

export default SystemSettings;
