import React from "react";
import { View, StyleSheet, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function UsersMap() {
  // Dummy users data
  const users = [
    {
      id: 1,
      name: "John Doe",
      latitude: 12.9916, // Katsina sample lat
      longitude: 7.6018, // Katsina sample lng
    },
    {
      id: 2,
      name: "Aisha Bello",
      latitude: 13.0,
      longitude: 7.7,
    },
    {
      id: 3,
      name: "Usman Sani",
      latitude: 12.95,
      longitude: 7.55,
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 12.9916,
          longitude: 7.6018,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
      >
        {users.map((user) => (
          <Marker
            key={user.id}
            coordinate={{ latitude: user.latitude, longitude: user.longitude }}
            title={user.name}
            description="Biodiversity Contributor"
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
