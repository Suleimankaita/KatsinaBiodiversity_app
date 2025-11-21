// screens/EducationalContent.js
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";

const EducationalContent = () => {
  const [contents, setContents] = useState([
    { id: "1", title: "Biodiversity in Katsina", type: "Article" },
    { id: "2", title: "How to report a sighting", type: "Guide" },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");

  const addContent = () => {
    if (!title) return;
    setContents([...contents, { id: Math.random().toString(), title, type: type || "Article" }]);
    setTitle(""); setType(""); setModalOpen(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Educational Content</Text>

      <FlatList
        data={contents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.type}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.addButton} onPress={() => setModalOpen(true)}>
        <Text style={{ color: "#fff" }}>+ Add Content</Text>
      </TouchableOpacity>

      <Modal visible={modalOpen} onRequestClose={() => setModalOpen(false)}>
        <View style={{ flex: 1, padding: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: "700" }}>New Content</Text>
          <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={styles.input} />
          <TextInput placeholder="Type (Article, Guide, Video)" value={type} onChangeText={setType} style={styles.input} />
          <TouchableOpacity style={styles.addButton} onPress={addContent}><Text style={{color:"#fff"}}>Save</Text></TouchableOpacity>
          <TouchableOpacity style={{ marginTop: 12 }} onPress={() => setModalOpen(false)}><Text style={{ color: "#007bff" }}>Cancel</Text></TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  card: { padding: 12, backgroundColor: "#fafafa", borderRadius: 8, marginVertical: 6 },
  title: { fontSize: 16, fontWeight: "600" },
  meta: { color: "#666", marginTop: 6 },
  addButton: { backgroundColor: "#0a7f42", padding: 12, borderRadius: 8, alignItems: "center", marginTop: 12 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 6, padding: 10, marginTop: 12 },
});

export default EducationalContent;
