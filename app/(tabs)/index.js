import { useFocusEffect } from '@react-navigation/native';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';


export default function SplashScreen() {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const startAnimation = () => {
    // Reset animations to initial state
    scaleAnim.setValue(1);
    opacityAnim.setValue(1);

    const timer = setTimeout(() => {
      // Start zoom out animation
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 0.8,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Navigate to onboarding after animation completes
        router.replace('/(tabs)/onboarding1');
      });
    }, 2000); // Wait 2 seconds before starting animation

    return timer;
  };

  useEffect(() => {
    const timer = startAnimation();
    return () => clearTimeout(timer);
  }, []);

  // Reset animation when component comes into focus
  useFocusEffect(
    React.useCallback(() => {
      const timer = startAnimation();
      return () => clearTimeout(timer);
    }, [])
  );



  return (
    <View style={styles.container}>
    {/* Background Decorative Semi-circles */}
    <View style={styles.semiCircle1} />
    <View style={styles.semiCircle2} />
    <View style={styles.semiCircle3} />
    <View style={styles.semiCircle4} />

    <Animated.Image 
      source={require('../../assets/images/chef-logo.png')} 
      style={[
        styles.logo,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        }
      ]}
      resizeMode="contain"
    />
    <Animated.Text 
      style={[
        styles.brandText,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
        }
      ]}
    >
      Taste Sphere
    </Animated.Text>
    

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#003366',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    paddingBottom: 40,
    paddingHorizontal: 20,
    paddingVertical: 5,
  },

  logo: {
    width: 325,
    height: 325,
    position: 'absolute',
    top: 300,
    left: '50%',
    marginLeft: -149.5,
    tintColor: '#fff',
    marginBottom: 20,
  },
  brandText: {
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 38,
    lineHeight: 38,
    letterSpacing: 0,
    color: '#fff',
    textAlign: 'center',
    position: 'absolute',
    top: 620,
    left: '55%',
    marginLeft: -96,
    opacity: 1,
    includeFontPadding: false,
    numberOfLines: 1,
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
});
