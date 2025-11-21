import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";

const users = [
  {
    id: "1",
    name: "Aisha Bello",
    email: "Aisha Bello",
    phone:"+123-456-7890",
    role: "Researcher",
    contributions: "🌳 12 species • 📍 8 reports",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    location: { latitude: 12.9908, longitude: 7.6018 },
  },
  {
    id: "2",
    name: "Suleiman Yusuf",
    email: "Suleiman Yusuf kaita",
    phone:"+123-456-7890",
    role: "Student",
    contributions: "🌳 5 species • 📍 3 reports",
    avatar: "https://randomuser.me/api/portraits/men/35.jpg",
    location: { latitude: 13.0106, longitude: 7.6667 },
  },
  {
    id: "3",
    name: "Fatima Musa",
    email: "Fatima Musa",
    phone:"+123-456-7890",
    role: "Volunteer",
    contributions: "🌳 7 species • 📍 4 reports",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    location: { latitude: 12.98, longitude: 7.62 },
  },
];


export default function UserProfile() {

    const { id } = useLocalSearchParams();
    const [user, setUser] = React.useState(null);
    useEffect(()=>{
        const find=users.find(u=>u.id===id);
        if(find){
            setUser(find);
        }

        console.log(find);

    },[id])

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>User Profile</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="search" size={22} color="#14532d" style={styles.icon} />
          <Ionicons name="settings-outline" size={22} color="#14532d" style={styles.icon} />
        </View>
      </View>

      {/* User Card */}
      <View style={styles.card}>
        <Image
          source={{ uri: user?.avatar }}
          style={styles.profileImage}
        />
        <View style={styles.userInfo}>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.contact}>{user?.name}@gmail.com</Text>
          <Text style={styles.contact}>{user?.phone}</Text>
          <Text style={styles.joined}>Joined on June 10, 2021</Text>
        </View>
      </View>

      {/* Role */}
      <Text style={styles.role}>{user?.role}</Text>

      {/* Contributions */}
      <Text style={styles.sectionTitle}>Contributions</Text>
      <View style={styles.statsCard}>
        <FontAwesome5 name="tree" size={20} color="green" />
        <Text style={styles.statsText}>12 Species Identified</Text>
      </View>
      <View style={styles.statsCard}>
        <Ionicons name="location" size={20} color="green" />
        <Text style={styles.statsText}>8 Reports Submitted</Text>
      </View>
      <View style={styles.statsCard}>
        <MaterialIcons name="access-time" size={20} color="green" />
        <Text style={styles.statsText}>2 days ago Last Active</Text>
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.locationButton}>
        <Ionicons name="map" size={20} color="#fff" />
        <Text style={styles.locationButtonText}>View All Users' Locations</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f9fdfb",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#14532d",
  },
  headerIcons: {
    flexDirection: "row",
  },
  icon: {
    marginLeft: 15,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
  },
  userInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
  },
  contact: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },
  joined: {
    fontSize: 12,
    color: "gray",
    marginTop: 5,
  },
  role: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#222",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  statsCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3fdf7",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  statsText: {
    marginLeft: 10,
    fontSize: 15,
    color: "#111",
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "green",
    borderRadius: 12,
    padding: 15,
    justifyContent: "center",
    marginTop: 20,
  },
  locationButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
});
