import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (email.trim() === "" || password.trim() === "") {
      Alert.alert("Missing Information", "Please enter your email and password.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Invalid Password", "Password must contain at least 6 characters.");
      return;
    }

    Alert.alert(
      "Login Successful",
      "This is a frontend demo."
    );
  };

  const handleForgotPassword = () => {
    Alert.alert(
      "Forgot Password?",
      "Password recovery will be added when authentication is connected."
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
            {/* Logo */}
            <View style={styles.logoBox}>
              <Text style={styles.logoIcon}>❧</Text>
            </View>

            <Text style={styles.appName}>LifeFlow</Text>

            {/* Heading */}
            <Text style={styles.heading}>Welcome Back!</Text>
            <Text style={styles.subtitle}>
              Let's make today a little more organised.
            </Text>

            {/* Email */}
            <View style={styles.form}>
              <Text style={styles.label}>Email Address</Text>

              <View style={styles.inputContainer}>
            
                <TextInput
                  style={styles.input}
                  placeholder="Enter you email"
                  placeholderTextColor="#89938B"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              {/* Password */}
              <View style={styles.passwordHeading}>
                <Text style={styles.label}>Password</Text>

                <TouchableOpacity onPress={handleForgotPassword}>
                  <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.inputContainer}>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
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

              {/* Login Button */}
              <TouchableOpacity
                style={styles.loginButton}
                onPress={handleLogin}
                activeOpacity={0.8}
              >
                <Text style={styles.loginButtonText}>Login</Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.line} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.line} />
            </View>

            {/* Create Account */}
            <Text style={styles.bottomText}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              style={styles.signupButton}
              onPress={() => router.push("/signup")}
              activeOpacity={0.8}
            >
              <Text style={styles.signupButtonText}>Create Account</Text>
            </TouchableOpacity>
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
    paddingVertical: 30,
  },

  container: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 25,
    alignItems: "center",
  },

  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#E6F0E5",
    justifyContent: "center",
    alignItems: "center",
  },

  logoIcon: {
    fontSize: 43,
    color: "#285943",
  },

  appName: {
    fontSize: 19,
    fontWeight: "700",
    color: "#285943",
    marginTop: 9,
    marginBottom: 35,
  },

  heading: {
    fontSize: 29,
    fontWeight: "700",
    color: "#29352F",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#89938B",
    marginTop: 9,
    marginBottom: 35,
    textAlign: "center",
  },

  form: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#29352F",
    marginBottom: 9,
  },

  inputContainer: {
    height: 55,
    borderWidth: 1,
    borderColor: "#DBE5DA",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 23,
  },

  inputIcon: {
    fontSize: 18,
    color: "#89938B",
    marginRight: 11,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: "#29352F",
    height: "100%",
  },

  passwordHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  forgotText: {
    color: "#285943",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 9,
  },

  showText: {
    color: "#285943",
    fontSize: 12,
    fontWeight: "600",
    paddingLeft: 8,
  },

  loginButton: {
    height: 54,
    backgroundColor: "#285943",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: 27,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#DBE5DA",
  },

  orText: {
    color: "#89938B",
    fontSize: 12,
    marginHorizontal: 15,
  },

  bottomText: {
    fontSize: 13,
    color: "#89938B",
    marginBottom: 13,
  },

  signupButton: {
    width: "100%",
    height: 52,
    backgroundColor: "#E6F0E5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  signupButtonText: {
    color: "#285943",
    fontSize: 15,
    fontWeight: "700",
  },
});