
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function LoginScreen({ onCreateAccount }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <View style={styles.header}>
            <View style={styles.logoBox}>
              <Text style={styles.logoSymbol}>❧</Text>
            </View>

            <Text style={styles.logoText}>LifeFlow</Text>

            <Text style={styles.heading}>Welcome Back!</Text>

            <Text style={styles.subtitle}>
              Let's make today a little more organised.
            </Text>
          </View>

          {/* Login Form */}
          <View style={styles.form}>

            {/* Email */}
            <View>
              <Text style={styles.label}>Email address</Text>

              <View style={styles.inputBox}>
                <Text style={styles.inputIcon}>✉</Text>

                <TextInput
                  style={styles.input}
                  placeholder="you@university.edu"
                  placeholderTextColor="#89938B"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password */}
            <View>
              <Text style={styles.label}>Password</Text>

              <View style={styles.inputBox}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor="#89938B"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />

                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  <Text style={styles.eyeIcon}>
                    {showPassword ? "◉" : "◎"}
                  </Text>
                </Pressable>
              </View>

              <Pressable
                style={styles.forgotButton}
                onPress={() =>
                  Alert.alert("Forgot Password", "Password recovery will be added later.")
                }
              >
                <Text style={styles.forgotText}>
                  Forgot Password?
                </Text>
              </Pressable>
            </View>

            {/* Login Button */}
            <Pressable
              style={styles.loginButton}
              onPress={() =>
                Alert.alert("LifeFlow", "Login functionality will be added later.")
              }
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </Pressable>

          </View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Create Account */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?
            </Text>

            <Pressable
              style={styles.createButton}
              onPress={() => {
                if (onCreateAccount) {
                  onCreateAccount();
                } else {
                  Alert.alert("LifeFlow", "Sign Up screen will be connected later.");
                }
              }}
            >
              <Text style={styles.createButtonText}>
                Create Account
              </Text>
            </Pressable>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF9F2",
  },

  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 35,
  },

  header: {
    alignItems: "center",
    marginBottom: 38,
  },

  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: "#E6F0E5",
    borderWidth: 1,
    borderColor: "#DBE5DA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  logoSymbol: {
    fontSize: 39,
    color: "#285943",
  },

  logoText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#285943",
    marginBottom: 35,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#29352F",
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#404941",
    textAlign: "center",
  },

  form: {
    gap: 22,
  },

  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#29352F",
    marginBottom: 8,
  },

  inputBox: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DBE5DA",
    borderRadius: 12,
    paddingHorizontal: 14,
  },

  inputIcon: {
    fontSize: 20,
    color: "#285943",
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: "#29352F",
    paddingVertical: 13,
  },

  eyeButton: {
    padding: 7,
  },

  eyeIcon: {
    fontSize: 20,
    color: "#404941",
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: 10,
    paddingVertical: 5,
  },

  forgotText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#285943",
  },

  loginButton: {
    height: 52,
    backgroundColor: "#285943",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 3,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
    gap: 14,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#DBE5DA",
  },

  orText: {
    fontSize: 12,
    color: "#404941",
    fontWeight: "500",
  },

  footer: {
    alignItems: "center",
    gap: 12,
  },

  footerText: {
    fontSize: 14,
    color: "#404941",
  },

  createButton: {
    width: "100%",
    minHeight: 52,
    backgroundColor: "#E6F0E5",
    borderWidth: 1,
    borderColor: "#DBE5DA",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  createButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#285943",
  },
});
