
import React, { useState } from "react";
import { useRouter } from "expo-router";
import {Alert,KeyboardAvoidingView,Platform,SafeAreaView,ScrollView,
         StyleSheet,Text,TextInput,TouchableOpacity,View,} from "react-native";

import AppLogo from "../../components/AppLogo";
import { useAuth } from "../../context/AuthContext";

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin() {
    if (email.trim() === "" || password.trim() === "") {
      Alert.alert("Missing Details", "Please enter your email and password.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Weak Password", "Password must be at least 6 characters.");
      return;
    }

    login(email.trim());
    router.replace("/(tabs)");
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topShape} />
          <View style={styles.bottomShape} />

          <View style={styles.content}>
            <AppLogo />

            <Text style={styles.welcomeTitle}>Welcome Back!</Text>

            <Text style={styles.subtitle}>
              Let's make today a little more organised.
            </Text>

            <Text style={styles.label}>Email Address</Text>

            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#9B8178"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#9B8178"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.showText}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.forgotButton}
              onPress={() =>
                Alert.alert(
                  "Forgot Password",
                  "Password reset will be available later."
                )
              }
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.divider} />
            </View>

            <TouchableOpacity
              style={styles.signupButton}
              onPress={() => router.push("/signup")}
            >
              <Text style={styles.signupButtonText}>Create Account</Text>
            </TouchableOpacity>

            <Text style={styles.bottomText}>
              Your day, your goals, your LifeFlow.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5E9",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 35,
    overflow: "hidden",
  },

  content: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 25,
    zIndex: 1,
  },

  topShape: {
    position: "absolute",
    top: -100,
    right: -100,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#F3A096",
    opacity: 0.75,
  },

  bottomShape: {
    position: "absolute",
    bottom: -130,
    left: -100,
    width: 270,
    height: 270,
    borderRadius: 135,
    backgroundColor: "#F4D68A",
    opacity: 0.7,
  },

  welcomeTitle: {
    color: "#552338",
    fontSize: 31,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#71364C",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 35,
  },

  label: {
    color: "#432331",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 9,
  },

  inputContainer: {
    height: 55,
    backgroundColor: "#FFFAF5",
    borderWidth: 1.3,
    borderColor: "#E8CDBF",
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 23,
  },

  input: {
    flex: 1,
    height: "100%",
    color: "#432331",
    fontSize: 14,
  },

  showText: {
    color: "#922D50",
    fontSize: 13,
    fontWeight: "bold",
    padding: 5,
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -12,
    marginBottom: 22,
  },

  forgotText: {
    color: "#C94F70",
    fontSize: 13,
    fontWeight: "700",
  },

  loginButton: {
    height: 56,
    backgroundColor: "#922D50",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 3,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E8CDBF",
  },

  orText: {
    color: "#71364C",
    fontSize: 13,
    fontWeight: "600",
    marginHorizontal: 15,
  },

  signupButton: {
    height: 54,
    borderWidth: 1.5,
    borderColor: "#922D50",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF5E9",
  },

  signupButtonText: {
    color: "#922D50",
    fontSize: 15,
    fontWeight: "bold",
  },

  bottomText: {
    color: "#71364C",
    fontSize: 13,
    textAlign: "center",
    marginTop: 28,
  },
});
