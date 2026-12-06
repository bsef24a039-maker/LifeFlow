
import React from "react";
import {View,Text,Image,ScrollView,StyleSheet,SafeAreaView, TouchableOpacity,} from "react-native";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Background Decorations */}
        <View style={styles.topBlob} />
        <View style={styles.topBlobInner} />

        <View style={styles.bottomWaveOne} />
        <View style={styles.bottomWaveTwo} />
        <View style={styles.bottomWaveThree} />

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >

          <View style={styles.header}>

            <Text style={styles.logo}>❧</Text>

            <Text style={styles.appName}>LifeFlow</Text>

            <Text style={styles.tagline}>
              Plan • Focus • Achieve
            </Text>

            <Text style={styles.description}>
              Your day, your goals, your LifeFlow.
            </Text>

          </View>

       
          <View style={styles.illustrationContainer}>

            <Image
              source={require("../../assets/images/lifeflow-illustration.png")}
              style={styles.studyImage}
              resizeMode="cover"
            />

          </View>

   
          <View style={styles.footer}>

            <TouchableOpacity
              style={styles.startButton}
              activeOpacity={0.85}
              onPress={() => router.push("/(auth)/login")}
            >
             <Text style={styles.buttonText}>Get Started</Text>
                <Text style={styles.arrow}>➜</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
              A fresh start begins with one small step ✦
            </Text>

          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: "#FFF5E9",
  },

  container: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: "#FFF5E9",
  },

  content: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 35,
  },


  topBlob: {
    position: "absolute",
    top: -30,
    right: -35,
    width: 150,
    height: 150,
    borderBottomLeftRadius: 100,
    backgroundColor: "#F3A096",
  },

  topBlobInner: {
    position: "absolute",
    top: -30,
    right: 5,
    width: 85,
    height: 85,
    borderBottomLeftRadius: 70,
    backgroundColor: "#C94F70",
    opacity: 0.45,
  },

  bottomWaveOne: {
    position: "absolute",
    bottom: -45,
    left: -35,
    width: "120%",
    height: 120,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    backgroundColor: "#F3A096",
    transform: [{ rotate: "-5deg" }],
    opacity: 0.7,
  },

  bottomWaveTwo: {
    position: "absolute",
    bottom: -65,
    left: -30,
    width: "120%",
    height: 115,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    backgroundColor: "#C94F70",
    transform: [{ rotate: "4deg" }],
  },

  bottomWaveThree: {
    position: "absolute",
    bottom: -65,
    right: -45,
    width: 150,
    height: 100,
    borderTopLeftRadius: 100,
    backgroundColor: "#922D50",
  },

  /* Header */
  header: {
    alignItems: "center",
    width: "100%",
    marginTop: 20,
  },

  logo: {
    fontSize: 65,
    color: "#922D50",
    marginBottom: 2,
  },

  appName: {
    fontSize: 42,
    fontWeight: "800",
    color: "#552338",
    letterSpacing: -1,
  },

  tagline: {
    fontSize: 15,
    fontWeight: "700",
    color: "#7A4755",
    marginTop: 8,
  },

  description: {
    fontSize: 14,
    color: "#9B8178",
    marginTop: 10,
    textAlign: "center",
  },


  illustrationContainer: {
    width: "100%",
    maxWidth: 330,
    height: 280,
    marginTop: 35,
    marginBottom: 35,
    justifyContent: "center",
    alignItems: "center",
  },

  studyImage: {
    width: "100%",
    height: "100%",
    borderRadius: 25,
  },

  /* Footer */
  footer: {
    width: "100%",
    alignItems: "center",
    marginTop: 15,
  },

  startButton: {
    width: "85%",
    height: 55,
    borderRadius: 30,
    backgroundColor: "#922D50",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#552338",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  arrow: {
    color: "#FFFFFF",
    fontSize: 23,
    marginLeft: 12,
  },

  footerText: {
    fontSize: 11,
    color: "#7A4755",
    marginTop: 17,
    textAlign: "center",
  },

});
