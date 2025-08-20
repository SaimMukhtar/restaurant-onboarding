import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Onboarding3() {
  return (
    <View style={styles.container}>
      {/* Background Decorative Semi-circles */}
      <View style={styles.semiCircle1} />
      <View style={styles.semiCircle2} />
      <View style={styles.semiCircle3} />
      <View style={styles.semiCircle4} />
      
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push('/(tabs)/onboarding2')}>
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Icon */}
      <View style={styles.iconContainer}>
        <View style={styles.iconWrapper}>
          <Image source={require('../../assets/images/question.png')} style={styles.image} />
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>Personalised recommendations</Text>
      
      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Get dining suggestions tailored to your taste – powered by your preferences, location, and trending food experiences.
      </Text>

      {/* Bottom Navigation */}
      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.navigator} onPress={() => router.push('/(tabs)/login')}>
          <Text style={styles.navigatorText}>Get Started</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#003366',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 10,
  },
  iconContainer: {
    position: 'absolute',
    top: 141,
    left: 90,
    width: 250,
    height: 250,
    backgroundColor: '#fff',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    transform: [{ rotate: '45deg' }],
  },
  iconWrapper: {
    transform: [{ rotate: '-45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { 
    width: 190, 
    height: 190, 
    resizeMode: 'contain' 
  },
  title: { 
    position: 'absolute',
    top: 500,
    left: 20,
    width: 331,
    height: 96,
    fontFamily: 'Poppins',
    fontSize: 40, 
    fontWeight: '600', 
    color: '#fff', 
    textAlign: 'left',
    lineHeight: 50,
    letterSpacing: 0,
  },
  subtitle: { 
    position: 'absolute',
    top: 600,
    left: 17,
    width: 374,
    height: 66,
    fontFamily: 'Poppins',
    fontSize: 22, 
    color: '#fff', 
    textAlign: 'left',
    lineHeight: 24,
    letterSpacing: 0.4,
  },
  bottomRow: {
    position: 'absolute',
    bottom: 170,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  /*progressBar: { 
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'flex-start'
  },
  activeDash: { 
    width: 41, 
    height: 7, 
    backgroundColor: '#fff', 
    marginHorizontal: 4,
    borderRadius: 50,
  },
  inactiveDash: { 
    width: 41, 
    height: 7, 
    backgroundColor: 'rgba(255,255,255,0.3)', 
    marginHorizontal: 4,
    borderRadius: 50,
  },*/
  navigator: { 
    width: 390,
    height: 50,
    backgroundColor: '#fff', 
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  navigatorText: {
    fontFamily: 'Poppins',
    fontWeight: '800',
    fontStyle: 'normal',
    fontSize: 15.2,
    lineHeight: 15.2,
    letterSpacing: 1.27,
    textAlign: 'center',
    color: '#003366',
  },
  // Background decorative semi-circles
  semiCircle1: {
    position: 'absolute',
    top: 300,
    left: -320,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: '#003162',
    zIndex: 0,
  },
  semiCircle2: {
    position: 'absolute',
    top: -50,
    right: -140,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#003162',
    zIndex: 0,
  },
  semiCircle3: {
    position: 'absolute',
    bottom: -100,
    right: -200,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: '#003162',
    zIndex: 0,
  },
  /*semiCircle4: {
    position: 'absolute',
    bottom: -220,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255,255,255,0.05)',
    zIndex: 0,
  },*/
});
