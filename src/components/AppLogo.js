import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AppLogo() {
  return (
    <View style={styles.logo}>
      <Text style={styles.logoText}>❧</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 80,
    height: 80,
    borderRadius: 26,
    backgroundColor: "#F8DDE0",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 22,
  },
  logoText: {
    fontSize: 55,
    color: "#922D50",
  },
});
