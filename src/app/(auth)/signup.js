
import React, { useState } from "react";
import {View,Text,TextInput,TouchableOpacity,StyleSheet,
       SafeAreaView, ScrollView,Alert,} from "react-native";
import { useRouter } from "expo-router";
import AppLogo from "../../components/AppLogo";
import { useAuth } from "../../context/AuthContext";

export default function SignupScreen() {
  const router = useRouter();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert("Missing Information", "Please fill in all fields.");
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

    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Your passwords do not match.");
      return;
    }

    signup(name.trim(), email.trim());

    Alert.alert("Welcome to LifeFlow!", "Your account has been created.", [
      {
        text: "Continue",
        onPress: () => router.replace("/(tabs)"),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AppLogo />

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Start organizing your student life with LifeFlow.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor="#A98D87"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#A98D87"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordBox}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Create a password"
              placeholderTextColor="#A98D87"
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

          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter password again"
            placeholderTextColor="#A98D87"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />

          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomText}>
          <Text style={styles.normalText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.replace("/login")}>
            <Text style={styles.linkText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5E9",
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 25,
  },
  title: {
    color: "#552338",
    fontSize: 29,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#9B8178",
    fontSize: 13,
    textAlign: "center",
    marginTop: 9,
    marginBottom: 20,
  },
  form: {
    backgroundColor: "#FFFAF5",
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#EED8D0",
  },
  label: {
    color: "#552338",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    height: 49,
    backgroundColor: "#FFF5E9",
    borderWidth: 1,
    borderColor: "#EED8D0",
    borderRadius: 14,
    paddingHorizontal: 15,
    color: "#552338",
    fontSize: 14,
  },
  passwordBox: {
    height: 49,
    backgroundColor: "#FFF5E9",
    borderWidth: 1,
    borderColor: "#EED8D0",
    borderRadius: 14,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    color: "#552338",
    fontSize: 14,
  },
  showText: {
    color: "#C94F70",
    fontWeight: "bold",
    fontSize: 12,
  },
  button: {
    height: 52,
    backgroundColor: "#922D50",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  bottomText: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 22,
  },
  normalText: {
    color: "#9B8178",
    fontSize: 13,
  },
  linkText: {
    color: "#922D50",
    fontSize: 13,
    fontWeight: "bold",
  },
});
