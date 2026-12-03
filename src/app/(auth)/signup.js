import React, { useState } from "react";
import { View, Text,TextInput,TouchableOpacity,StyleSheet,SafeAreaView,ScrollView, KeyboardAvoidingView,Platform, Alert,} from "react-native";
import { useRouter } from "expo-router";

export default function SignupScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = () => {
    if (
      name.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      Alert.alert("Missing Information", "Please fill in all fields.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Weak Password",
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Both passwords must match.");
      return;
    }

    Alert.alert(
      "Account Created!",
      "This is a frontend demo. Real account creation will be added later.",
      [
        {
          text: "Go to Login",
          onPress: () => router.replace("/login"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {/* Back Button */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            {/* Logo */}
            <View style={styles.logoBox}>
              <Text style={styles.logoIcon}>❧</Text>
            </View>

            <Text style={styles.appName}>LifeFlow</Text>

            {/* Heading */}
            <Text style={styles.heading}>Create Account</Text>
            <Text style={styles.subtitle}>
              Start building better days, one step at a time.
            </Text>

            {/* Name */}
            <View style={styles.form}>
              <Text style={styles.label}>Full Name</Text>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your name"
                  placeholderTextColor="#89938B"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                />
              </View>

              {/* Email */}
              <Text style={styles.label}>Email Address</Text>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your Email"
                  placeholderTextColor="#89938B"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              {/* Password */}
              <Text style={styles.label}>Password</Text>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Create a password"
                  placeholderTextColor="#89938B"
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

              {/* Confirm Password */}
              <Text style={styles.label}>Confirm Password</Text>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter password again"
                  placeholderTextColor="#89938B"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                />

                <TouchableOpacity
                  onPress={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  <Text style={styles.showText}>
                    {showConfirmPassword ? "Hide" : "Show"}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Create Account Button */}
              <TouchableOpacity
                style={styles.signupButton}
                onPress={handleSignup}
                activeOpacity={0.8}
              >
                <Text style={styles.signupButtonText}>Create Account</Text>
              </TouchableOpacity>
            </View>

            {/* Login Link */}
            <View style={styles.bottomContainer}>
              <Text style={styles.bottomText}>Already have an account?</Text>

              <TouchableOpacity onPress={() => router.replace("/login")}>
                <Text style={styles.loginText}> Login</Text>
              </TouchableOpacity>
            </View>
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

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 25,
  },

  container: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 25,
  },

  backButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
    paddingVertical: 5,
  },

  backText: {
    color: "#285943",
    fontSize: 14,
    fontWeight: "600",
  },

  logoBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#E6F0E5",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },

  logoIcon: {
    fontSize: 40,
    color: "#285943",
  },

  appName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#285943",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 22,
  },

  heading: {
    fontSize: 27,
    fontWeight: "700",
    color: "#29352F",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 13,
    color: "#89938B",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 27,
  },

  form: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#29352F",
    marginBottom: 8,
  },

  inputContainer: {
    height: 52,
    borderWidth: 1,
    borderColor: "#DBE5DA",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 17,
  },

  input: {
    flex: 1,
    height: "100%",
    fontSize: 14,
    color: "#29352F",
  },

  showText: {
    color: "#285943",
    fontSize: 12,
    fontWeight: "600",
    paddingLeft: 8,
  },

  signupButton: {
    height: 53,
    backgroundColor: "#285943",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 7,
  },

  signupButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  bottomContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
    flexWrap: "wrap",
  },

  bottomText: {
    fontSize: 13,
    color: "#89938B",
  },

  loginText: {
    fontSize: 13,
    color: "#285943",
    fontWeight: "700",
  },
});