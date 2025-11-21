import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker, Callout } from "react-native-maps";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";

// Sample users
const users = [
  {
    id: "1",
    name: "Aisha Bello",
    role: "Researcher",
    contributions: "🌳 12 species • 📍 8 reports",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    location: { latitude: 12.9908, longitude: 7.6018 },
  },
  {
    id: "2",
    name: "Suleiman Yusuf",
    role: "Student",
    contributions: "🌳 5 species • 📍 3 reports",
    avatar: "https://randomuser.me/api/portraits/men/35.jpg",
    location: { latitude: 13.0106, longitude: 7.6667 },
  },
  {
    id: "3",
    name: "Fatima Musa",
    role: "Volunteer",
    contributions: "🌳 7 species • 📍 4 reports",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    location: { latitude: 12.98, longitude: 7.62 },
  },
];

export default function AllUsersScreen() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list"); // "list" or "map"
  const mapRef = useRef(null);
  const navigation = useNavigation();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  // Zoom to user location
  const focusOnUser = (location) => {
    setView("map");
    setTimeout(() => {
      mapRef.current?.animateToRegion(
        {
          ...location,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        },
        1000
      );
    }, 500);
  };

    const Router = useRouter();


  // User card component with animation
  const UserCard = ({ item, index }) => {
    const slideAnim = useRef(new Animated.Value(20)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          delay: index * 120,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          delay: index * 120,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    
    return (
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
          backgroundColor: "#fff",
          flexDirection: "row",
          alignItems: "center",
          padding: 15,
          borderRadius: 15,
          marginBottom: 12,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 5,
          elevation: 3,
        }}
      >
        <TouchableOpacity
          style={{ flexDirection: "row", flex: 1, alignItems: "center" }}
          onPress={() => focusOnUser(item.location)}
        >
          <Image
            source={{ uri: item.avatar }}
            style={{ width: 50, height: 50, borderRadius: 25, marginRight: 12 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "bold", color: "#333" }}>
              {item.name}
            </Text>
            <Text style={{ fontSize: 14, color: "gray" }}>{item.role}</Text>
            <Text style={{ fontSize: 12, color: "#4CAF50" }}>
              {item.contributions}
            </Text>
          </View>
        </TouchableOpacity>
        <Ionicons name="arrow-forward-circle" size={22} color="#2E7D32" />
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f4f9f4", padding: 16 }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: "bold", color: "#2E7D32" }}>
          All Users
        </Text>
        <Ionicons name="options" size={24} color="#2E7D32" />
      </View>

      {/* Tabs */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          backgroundColor: "#E8F5E9",
          borderRadius: 12,
          padding: 6,
          marginBottom: 16,
        }}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: view === "list" ? "#2E7D32" : "transparent",
            paddingVertical: 10,
            borderRadius: 10,
            alignItems: "center",
          }}
          onPress={() => setView("list")}
        >
          <Text
            style={{
              color: view === "list" ? "#fff" : "#2E7D32",
              fontWeight: "bold",
            }}
          >
            List View
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: view === "map" ? "#2E7D32" : "transparent",
            paddingVertical: 10,
            borderRadius: 10,
            alignItems: "center",
          }}
          onPress={() => setView("map")}
        >
          <Text
            style={{
              color: view === "map" ? "#fff" : "#2E7D32",
              fontWeight: "bold",
            }}
          >
            Map View
          </Text>
        </TouchableOpacity>
      </View>

      {/* Conditional Rendering */}
      {view === "list" ? (
        <>
          {/* Search Bar */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#fff",
              borderRadius: 12,
              paddingHorizontal: 10,
              marginBottom: 16,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 3,
              elevation: 2,
            }}
          >
            <Ionicons name="search" size={20} color="gray" />
            <TextInput
              placeholder="Search by name..."
              value={search}
              onChangeText={setSearch}
              style={{
                flex: 1,
                marginLeft: 8,
                paddingVertical: 8,
                fontSize: 14,
              }}
            />
          </View>

          {/* User List */}
          <FlatList
            data={filteredUsers}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <UserCard item={item} index={index} />
            )}
            contentContainerStyle={{ paddingBottom: 80 }}
          />
        </>
      ) : (
        <Animated.View
          style={{
            flex: 1,
            borderRadius: 12,
            overflow: "hidden",
            opacity: 1,
          }}
        >
          <MapView
            ref={mapRef}
            style={{ flex: 1 }}
            initialRegion={{
              latitude: 12.9908,
              longitude: 7.6018,
              latitudeDelta: 0.2,
              longitudeDelta: 0.2,
            }}
          >
            {users.map((user) => (
              <Marker
                key={user.id}
                coordinate={user.location}
                title={user.name}
              >
                <Image
                  source={{ uri: user.avatar }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    borderWidth: 2,
                    borderColor: "#2E7D32",
                  }}
                />
                <Callout
                  tooltip
                  onPress={() => Router.push(`../Admin_stack/AllUser/${user.id}`)}
                >
                  <View
                    style={{
                      backgroundColor: "#fff",
                      padding: 10,
                      borderRadius: 12,
                      width: 180,
                      alignItems: "center",
                    }}
                  >
                    <Image
                      source={{ uri: user.avatar }}
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: 25,
                        marginBottom: 8,
                      }}
                    />
                    <Text
                      style={{
                        fontWeight: "bold",
                        fontSize: 16,
                        marginBottom: 4,
                      }}
                    >
                      {user.name}
                    </Text>
                    <Text style={{ color: "gray", fontSize: 13 }}>
                      {user.role}
                    </Text>
                    <Text
                      style={{ fontSize: 12, color: "#4CAF50", marginTop: 4 }}
                    >
                      {user.contributions}
                    </Text>
                    <Text
                      style={{
                        fontSize: 12,
                        color: "#2196F3",
                        marginTop: 6,
                        textDecorationLine: "underline",
                      }}
                    >
                      View Profile →
                    </Text>
                  </View>
                </Callout>
              </Marker>
            ))}
          </MapView>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}
