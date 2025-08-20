import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function BottomNavBar({ activePage = 'home' }) {
  return (
    <View style={styles.navBar}>
      {/* Home Section */}
      <TouchableOpacity 
        style={[
          styles.navItem, 
          activePage === 'home' && styles.navItemActive
        ]} 
        onPress={() => router.push('/(tabs)/home')}
      >
        <Ionicons 
          name="search" 
          size={23} 
          color={activePage === 'home' ? '#fff' : '#ccc'} 
        />
        <Text style={[
          styles.navText,
          activePage === 'home' && styles.navTextActive
        ]}>Home</Text>
      </TouchableOpacity>

      {/* Trending Section */}
      <TouchableOpacity 
        style={[
          styles.navItem, 
          activePage === 'trending' && styles.navItemActive
        ]} 
        onPress={() => router.push('/(tabs)/trending')}
      >
        <View style={styles.signalBars}>
          <View style={[
            styles.signalBar1,
            activePage === 'trending' && styles.signalBarActive
          ]} />
          <View style={[
            styles.signalBar2,
            activePage === 'trending' && styles.signalBarActive
          ]} />
          <View style={[
            styles.signalBar3,
            activePage === 'trending' && styles.signalBarActive
          ]} />
        </View>
        <Text style={[
          styles.navText,
          activePage === 'trending' && styles.navTextActive
        ]}>Trending</Text>
      </TouchableOpacity>

      {/* Settings Button */}
      <TouchableOpacity 
        style={[
          styles.settingsButton, 
          activePage === 'settings' && styles.settingsButtonActive
        ]} 
        onPress={() => router.push('/(tabs)/settings')}
      >
        <Ionicons 
          name="settings-outline" 
          size={20} 
          color={activePage === 'settings' ? '#fff' : '#ccc'} 
          style={styles.settingsIcon} 
        />
        <Text style={[
          styles.settingsText,
          activePage === 'settings' && styles.settingsTextActive
        ]}>Setting</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navBar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 87,
    backgroundColor: '#003366',
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  navItemActive: {
    backgroundColor: '#0066CC',
  },
  navText: {
    fontFamily: 'Poppins',
    fontWeight: '500',
    fontStyle: 'normal',
    fontSize: 15.06,
    lineHeight: 15.06,
    letterSpacing: -0.3,
    color: '#ccc',
  },
  navTextActive: {
    color: '#fff',
  },
  signalBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    height: 20,
  },
  signalBar1: {
    width: 3,
    height: 8,
    backgroundColor: '#ccc',
    borderRadius: 1.5,
  },
  signalBar2: {
    width: 3,
    height: 16,
    backgroundColor: '#ccc',
    borderRadius: 1.5,
  },
  signalBar3: {
    width: 3,
    height: 12,
    backgroundColor: '#ccc',
    borderRadius: 1.5,
  },
  signalBarActive: {
    backgroundColor: '#fff',
  },
  settingsButton: {
    backgroundColor: 'transparent',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingsButtonActive: {
    backgroundColor: '#0066CC',
  },
  settingsIcon: {
    marginRight: 4,
  },
  settingsText: {
    fontFamily: 'Poppins',
    fontWeight: '500',
    fontStyle: 'normal',
    fontSize: 15.06,
    lineHeight: 15.06,
    letterSpacing: -0.3,
    color: '#ccc',
  },
  settingsTextActive: {
    color: '#fff',
  },
});
