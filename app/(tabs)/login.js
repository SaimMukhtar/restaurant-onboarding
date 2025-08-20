import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);


  return (
    <View style={styles.container}>
      {/* Logo and Brand */}
      <View style={styles.logoContainer}>
        <Image 
          source={require('../../assets/images/chef-logo.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.brandText}>Taste Sphere</Text>
      </View>

      {/* Welcome Text */}
      <Text style={styles.welcomeTitle}>Welcome back! Glad to see you, Again!</Text>

      {/* Email Field */}
      <Text style={styles.fieldLabel}>Your Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        placeholderTextColor="#8391A1"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Password Field */}
      <Text style={styles.fieldLabel}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#8391A1"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity 
          style={styles.eyeIcon}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons 
            name={showPassword ? "eye-outline" : "eye-off-outline"} 
            size={24} 
            color="#8391A1" 
          />
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/(tabs)/home')}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>

      {/* Register Link */}
      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Doesn't have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/register')}>
          <Text style={styles.registerLink}>Register Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    marginRight: 15,
  },
  brandText: {
   // fontFamily: 'OvertheRainbow',
    fontSize: 45,
    color: '#1E232C',
    fontWeight: '325',
  },
  welcomeTitle: {
    fontSize: 35,
    fontWeight: '600',
    color: '#1E232C',
    textAlign: 'left',
    marginBottom: 0,
    lineHeight: 39,
    paddingHorizontal: 0,
  },
  fieldLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1E232C',
    marginBottom: 8,
    marginTop: 20,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingHorizontal: 13,
    paddingVertical: 16,
    paddingRight: 50,
    fontSize: 22,
    color: '#1E232C',
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 16,
    paddingRight: 50,
    fontSize: 22,
    color: '#1E232C',
  },
  eyeIcon: {
    position: 'absolute',
    right: 18,
    top: 16,
  },
  loginButton: {
    backgroundColor: '#003366',
    borderRadius: 25,
    paddingVertical: 16,
    marginTop: 60,
    marginBottom: 30,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '-15',
  },
  registerText: {
    fontSize: 15,
    color: '#000',
  },
  registerLink: {
    fontSize: 15,
    color: '#003366',
    fontWeight: 'bold',
  },
});
