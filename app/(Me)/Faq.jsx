// FAQScreen.js
import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, LayoutAnimation, Platform, UIManager, StyleSheet } from "react-native";
import MapView, { Marker ,PROVIDER_GOOGLE} from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

// Enable animation for Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const faqs = [
  {
    category: "Plants",
    data: [
      { q: "What unique plants are found in Katsina?", a: "Katsina has neem trees, baobab, and acacia species, vital for shade and medicine." },
      { q: "Why are these plants important?", a: "They prevent desertification, provide fruits, and are used in traditional medicine." },
    ],
  },
  {
    category: "Animals",
    data: [
      { q: "What animals live in Katsina?", a: "Gazelles, bush fowl, reptiles, and diverse bird species." },
      { q: "What is threatening animals?", a: "Deforestation, hunting, and climate change." },
    ],
  },
  {
    category: "Environment",
    data: [
      { q: "What are major environmental issues?", a: "Desertification, overgrazing, and deforestation." },
      { q: "How can they be controlled?", a: "Tree planting campaigns, sustainable grazing, and community awareness." },
    ],
  },
];

export default function FAQScreen() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleExpand = (index) => {
    LayoutAnimation.easeInEaseOut();
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.header}>Katsina Biodiversity FAQ</Text>

        {faqs.map((section, secIndex) => (
          <View key={secIndex} style={styles.section}>
            <Text style={styles.category}>{section.category}</Text>
            {section.data.map((item, index) => {
              const key = `${secIndex}-${index}`;
              const expanded = activeIndex === key;
              return (
                <View key={key}>
                  <TouchableOpacity
                    style={styles.questionBox}
                    onPress={() => toggleExpand(key)}
                  >
                    <Text style={styles.question}>{item.q}</Text>
                  </TouchableOpacity>
                  {expanded && (
                    <View style={styles.answerBox}>
                      <Text style={styles.answer}>{item.a}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        ))}

        {/* Map Section */}
        <Text style={styles.mapTitle}>Explore Biodiversity Locations</Text>
        <MapView
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          initialRegion={{
            latitude: 12.9882, // Katsina approx
            longitude: 7.6174,
            latitudeDelta: 0.5,
            longitudeDelta: 0.5,
          }}
        >
          {/* Example markers */}
          <Marker
            coordinate={{ latitude: 13.0, longitude: 7.6 }}
            title="Baobab Tree"
            description="Famous large Baobab tree in Katsina"
          />
          <Marker
            coordinate={{ latitude: 12.95, longitude: 7.7 }}
            title="Gazelle Habitat"
            description="Area known for gazelles and wild animals"
          />
        </MapView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginVertical: 16, color: "#2c3e50" },
  section: { marginVertical: 10, paddingHorizontal: 12 },
  category: { fontSize: 18, fontWeight: "600", marginBottom: 6, color: "#16a085" },
  questionBox: { backgroundColor: "#ecf0f1", padding: 12, borderRadius: 10, marginBottom: 4 },
  question: { fontSize: 16, fontWeight: "500" },
  answerBox: { backgroundColor: "#dff9fb", padding: 10, borderRadius: 8, marginBottom: 8 },
  answer: { fontSize: 15, color: "#2c3e50" },
  mapTitle: { fontSize: 18, fontWeight: "600", marginTop: 20, textAlign: "center", color: "#2980b9" },
  map: { height: 300, margin: 12, borderRadius: 12 },
});
