import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [locationPermission, setLocationPermission] = useState(true);
  const [topMediaApps, setTopMediaApps] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleRegister = () => {
    // Check if all required fields are filled
    if (fullName.trim() && age.trim() && city.trim() && email.trim() && password.trim() && confirmPassword.trim()) {
      setShowSuccessModal(true);
    } else {
      // You can add form validation alerts here if needed
      alert('Please fill in all required fields');
    }
  };

  const handleContinue = () => {
    setShowSuccessModal(false);
    router.push('/(tabs)/home');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Logo and Brand */}
      <View style={styles.logoContainer}>
        <Image 
          source={require('../../assets/images/chef-logo.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.brandText}>Taste Sphere</Text>
      </View>

      {/* Welcome Text 1 */}
      <Text style={styles.welcomeTitle}>Hello! Register to get</Text>

      {/* Welcome Text 2 */}
      <Text style={styles.welcomeTitle2}>started</Text>

      {/* Full Name Field */}
      <Text style={styles.fieldLabel}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor="#8391A1"
        value={fullName}
        onChangeText={setFullName}
      />

      {/* Age Field */}
      <Text style={styles.fieldLabel}>Age</Text>
      <TextInput
        style={styles.input}
        placeholder="Age"
        placeholderTextColor="#8391A1"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      {/* City Field */}
      <Text style={styles.fieldLabel}>City</Text>
      <TextInput
        style={styles.input}
        placeholder="City"
        placeholderTextColor="#8391A1"
        value={city}
        onChangeText={setCity}
      />

      {/* Location Permission Toggle */}
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionLabel}>Location permission request text</Text>
        <Switch
          value={locationPermission}
          onValueChange={setLocationPermission}
          trackColor={{ false: '#E8ECF4', true: '#003366' }}
          thumbColor={locationPermission ? '#fff' : '#8391A1'}
        />
      </View>

      {/* Location Permission Text */}
      <TextInput
        style={styles.locationTextArea}
        placeholder="To help you discover nearby restaurants we need access to your location."
        placeholderTextColor="#8391A1"
        multiline={true}
        numberOfLines={3}
        editable={false}
      />

      {/* Top 3 Media Apps Field */}
      <Text style={styles.fieldLabel}>Top 3 media apps</Text>
      <TextInput
        style={styles.input}
        placeholder="BBC, CNN, HBO"
        placeholderTextColor="#8391A1"
        value={topMediaApps}
        onChangeText={setTopMediaApps}
      />

      {/* Email Field */}
      <Text style={styles.fieldLabel}>Email Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Email Address"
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

      {/* Confirm Password Field */}
      <Text style={styles.fieldLabel}>Confirm Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#8391A1"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showConfirmPassword}
        />
        <TouchableOpacity 
          style={styles.eyeIcon}
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
        >
          <Ionicons 
            name={showConfirmPassword ? "eye-outline" : "eye-off-outline"} 
            size={24} 
            color="#8391A1" 
          />
        </TouchableOpacity>
      </View>

      {/* Register Button */}
      <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
        <Text style={styles.registerButtonText}>Register Now</Text>
      </TouchableOpacity>

      {/* Login Link */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/login')}>
          <Text style={styles.loginLink}>Login</Text>
        </TouchableOpacity>
      </View>

      {/* Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showSuccessModal}
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <BlurView intensity={10} style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Close Button */}
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowSuccessModal(false)}
            >
              <Ionicons name="close" size={40} color="#000" />
            </TouchableOpacity>

            {/* Success Icon */}
            <Image 
              source={require('../../assets/images/checkmark-icon.png')} 
              style={styles.checkmarkImage}
              resizeMode="contain"
            />

            {/* Success Text */}
            <Text style={styles.successTitle}>Account Created</Text>
            <Text style={styles.successMessage}>
              Your account has been{'\n'}successfully created
            </Text>

            {/* Continue Button */}
            <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </BlurView>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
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
    fontSize: 45,
    color: '#1E232C',
    fontWeight: '325',
  },
  welcomeTitle: {
    fontSize: 35,
    fontWeight: '600',
    color: '#1E232C',
    textAlign: 'left',
    marginBottom: 10,
    lineHeight: 39,
    paddingHorizontal: 0,
  },
  welcomeTitle2: {
    fontSize: 35,
    fontWeight: '600',
    color: '#1E232C',
    textAlign: 'left',
    marginBottom: 5,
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
  permissionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  permissionLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1E232C',
    flex: 1,
  },
  locationTextArea: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    paddingHorizontal: 13,
    paddingVertical: 16,
    fontSize: 22,
    color: '#1E232C',
    textAlignVertical: 'top',
    minHeight: 80,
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
  registerButton: {
    backgroundColor: '#003366',
    borderRadius: 25,
    paddingVertical: 18,
    marginTop: 40,
    marginBottom: 20,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginText: {
    fontSize: 15,
    color: '#000',
    marginBottom: 80,
  },
  loginLink: {
    fontSize: 15,
    color: '#003366',
    fontWeight: '600',
    marginBottom: 80,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 30,
    alignItems: 'center',
    width: 320,
    height: 300,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 10,
    padding: 15,
  },
  /*successIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#C8E6C9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },*/
  checkmarkImage: {
    width: 80,
    height: 80,
    marginBottom: 20,
    marginTop: -15,
  },
  successTitle: {
    fontFamily: 'Poppins',
    fontWeight: 'bold',
    fontStyle: 'normal',
    fontSize: 30,
    lineHeight: 30,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#1E232C',
    marginBottom: 10,
  },
  successMessage: {
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 25,
    lineHeight: 30,
    letterSpacing: 0.4,
    textAlign: 'center',
    color: '#000',
    marginBottom: 30,
  },
  continueButton: {
    backgroundColor: '#003366',
    borderRadius: 25,
    top : -10,
    paddingVertical: 18,
    paddingHorizontal: 80,
    width: '100%',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
