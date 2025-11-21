// screens/CommunityFeedback.js
import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput } from "react-native";

const CommunityFeedback = () => {
  const [feedback, setFeedback] = useState([
    { id: "1", user: "Aisha", message: "Please add offline mode." },
    { id: "2", user: "Bukar", message: "GPS tagging is inaccurate." },
  ]);
  const [reply, setReply] = useState("");

  const sendReply = (id) => {
    // stub for sending reply
    setReply("");
    alert("Reply sent (stub)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Community Feedback</Text>

      <FlatList
        data={feedback}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.user}>{item.user}</Text>
              <Text style={styles.msg}>{item.message}</Text>
            </View>

            <View style={{ width: 120 }}>
              <TextInput placeholder="Reply..." style={styles.inputSmall} value={reply} onChangeText={setReply} />
              <TouchableOpacity style={styles.btn} onPress={() => sendReply(item.id)}>
                <Text>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  card: { padding: 12, backgroundColor: "#fafafa", borderRadius: 8, marginVertical: 6, flexDirection: "row", justifyContent: "space-between" },
  user: { fontWeight: "700" },
  msg: { color: "#555", marginTop: 6 },
  inputSmall: { borderWidth: 1, borderColor: "#ddd", borderRadius: 6, padding: 8, marginBottom: 6 },
  btn: { backgroundColor: "#e6f4ea", padding: 8, borderRadius: 6, alignItems: "center" },
});

export default CommunityFeedback;
