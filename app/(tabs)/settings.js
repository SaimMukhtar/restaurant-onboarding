import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import BottomNavBar from '../../components/BottomNavBar';

export default function Settings() {
  const [accountInfo, setAccountInfo] = useState(false);
  const [password, setPassword] = useState(false);
  const [favorites, setFavorites] = useState(false);
  
  // Form states
  const [currentUsername, setCurrentUsername] = useState('Philippe Troussier');
  const [newUsername, setNewUsername] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleLogout = () => {
    // Navigate back to login page
    router.push('/(tabs)/login');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Image 
          source={require('../../assets/images/user-avatar.png')} 
          style={styles.profileImage}
          resizeMode="cover"
        />
        <Text style={styles.profileName}>Philippe Troussier</Text>
      </View>

      {/* General Settings */}
      <View style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>General</Text>
        
        {/* Account Information */}
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <View style={styles.settingIcon}>
              <Ionicons name="person-outline" size={24} color="#999" />
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingMainText}>Account information</Text>
              <Text style={styles.settingSubText}>Change your Account information</Text>
            </View>
          </View>
          <Switch
            value={accountInfo}
            onValueChange={setAccountInfo}
            trackColor={{ false: '#E8ECF4', true: '#003366' }}
            thumbColor={accountInfo ? '#fff' : '#8391A1'}
          />
        </View>

        {/* Account Information Expandable Content */}
        {accountInfo && (
          <View style={styles.expandableContent}>
            
            
            <Text style={styles.fieldLabel}>Current User Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Current User Name"
              placeholderTextColor="#8391A1"
              value={currentUsername}
              onChangeText={setCurrentUsername}
            />

            <Text style={styles.fieldLabel}>New UserName</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter New UserName"
              placeholderTextColor="#8391A1"
              value={newUsername}
              onChangeText={setNewUsername}
            />

            <TouchableOpacity style={styles.continueButton}>
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Password */}
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <View style={styles.settingIcon}>
              <Ionicons name="lock-closed-outline" size={24} color="#999" />
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingMainText}>Password</Text>
              <Text style={styles.settingSubText}>Change your Password</Text>
            </View>
          </View>
          <Switch
            value={password}
            onValueChange={setPassword}
            trackColor={{ false: '#E8ECF4', true: '#003366' }}
            thumbColor={password ? '#fff' : '#8391A1'}
          />
        </View>

        {/* Password Expandable Content */}
        {password && (
          <View style={styles.expandableContent}>
            
            
            <Text style={styles.fieldLabel}>Old Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your Old Password"
              placeholderTextColor="#8391A1"
              value={oldPassword}
              onChangeText={setOldPassword}
              secureTextEntry={true}
            />

            <Text style={styles.fieldLabel}>New Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your New Password"
              placeholderTextColor="#8391A1"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry={true}
            />

            <TouchableOpacity style={styles.continueButton}>
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Favorites */}
        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <View style={styles.settingIcon}>
              <Ionicons name="heart-outline" size={24} color="#999" />
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingMainText}>Favorites</Text>
              <Text style={styles.settingSubText}>List of all your Favorites Restaurants</Text>
            </View>
          </View>
          <Switch
            value={favorites}
            onValueChange={setFavorites}
            trackColor={{ false: '#E8ECF4', true: '#003366' }}
            thumbColor={favorites ? '#fff' : '#8391A1'}
          />
        </View>

        {/* Favorites Expandable Content */}
        {favorites && (
          <View style={styles.expandableContent}>
           
            
            {/* KFC Favorite 1 */}
            <View style={styles.favoriteItem}>
              <View style={styles.favoriteLeft}>
                <Ionicons name="heart" size={20} color="#003366" />
                <View style={styles.favoriteText}>
                  <Text style={styles.favoriteName}>KFC</Text>
                  <Text style={styles.favoriteLocation}>Location</Text>
                </View>
              </View>
              <Image 
                source={require('../../assets/images/kfc-image.jpeg')} 
                style={styles.favoriteImage}
                resizeMode="cover"
              />
            </View>

            {/* KFC Favorite 2 */}
            <View style={styles.favoriteItem}>
              <View style={styles.favoriteLeft}>
                <Ionicons name="heart" size={20} color="#003366" />
                <View style={styles.favoriteText}>
                  <Text style={styles.favoriteName}>KFC</Text>
                  <Text style={styles.favoriteLocation}>Location</Text>
                </View>
              </View>
              <Image 
                source={require('../../assets/images/kfc-image.jpeg')} 
                style={styles.favoriteImage}
                resizeMode="cover"
              />
            </View>

            {/* KFC Favorite 3 */}
            <View style={styles.favoriteItem}>
              <View style={styles.favoriteLeft}>
                <Ionicons name="heart" size={20} color="#003366" />
                <View style={styles.favoriteText}>
                  <Text style={styles.favoriteName}>KFC</Text>
                  <Text style={styles.favoriteLocation}>Location</Text>
                </View>
              </View>
              <Image 
                source={require('../../assets/images/kfc-image.jpeg')} 
                style={styles.favoriteImage}
                resizeMode="cover"
              />
            </View>

            <TouchableOpacity style={styles.continueButton}>
              <Text style={styles.continueButtonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Log Out Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <View style={styles.logoutLeft}>
          <View style={styles.logoutIcon}>
            <Ionicons name="log-out-outline" size={24} color="#999" />
          </View>
          <Text style={styles.logoutText}>Log Out</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#999" />
      </TouchableOpacity>

      {/* Bottom Navigation Bar */}
      <BottomNavBar activePage="settings" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8F9',
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E232C',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E232C',
  },
  settingsCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E232C',
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F7F8F9',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F7F8F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  settingText: {
    flex: 1,
  },
  settingMainText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E232C',
    marginBottom: 4,
  },
  settingSubText: {
    fontSize: 14,
    color: '#8391A1',
  },
  // Expandable Content Styles
  expandableContent: {
    backgroundColor: '#F7F8F9',
    borderRadius: 10,
    padding: 20,
    marginTop: 10,
    marginBottom: 10,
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
    fontSize: 18,
    color: '#1E232C',
    width: '100%',
  },
  continueButton: {
    backgroundColor: '#003366',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 30,
    width: '90%',
    marginTop: 20,
    alignItems: 'center',
    alignSelf: 'center',
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '400',
    textAlign: 'center',
  },
  // Favorites Styles
  favoriteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8ECF4',
    width: '100%',
  },
  favoriteLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  favoriteText: {
    marginLeft: 12,
  },
  favoriteName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E232C',
    marginBottom: 4,
  },
  favoriteLocation: {
    fontSize: 14,
    color: '#8391A1',
  },
  favoriteImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  logoutButton: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 140,
  },
  logoutLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F7F8F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E232C',
  },
});
