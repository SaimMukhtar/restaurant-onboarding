import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import BottomNavBar from '../../components/BottomNavBar';

export default function FindRestaurant() {
  return (
    <View style={styles.container}>
      {/* Status Bar */}
      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>9:41</Text>
        <View style={styles.statusIcons}>
          <Ionicons name="cellular" size={16} color="#000" />
          <Ionicons name="wifi" size={16} color="#000" />
          <Ionicons name="battery-full" size={16} color="#000" />
        </View>
      </View>

      {/* Map Section */}
      <View style={styles.mapSection}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        {/* Map Background */}
        <View style={styles.mapBackground}>
          {/* Street Names */}
          <View style={styles.streetNames}>
            <Text style={styles.streetName}>Athens St</Text>
            <Text style={styles.streetName}>Moscow St</Text>
            <Text style={styles.streetName}>Munich St</Text>
            <Text style={styles.streetName}>Ina Ct</Text>
            <Text style={styles.streetName}>John F Shelley Dr</Text>
            <Text style={styles.streetName}>Persia Ave</Text>
            <Text style={styles.streetName}>Mansell St</Text>
            <Text style={styles.streetName}>Hahn St</Text>
            <Text style={styles.streetName}>Bacon St</Text>
            <Text style={styles.streetName}>Wayla</Text>
          </View>

          {/* Water Bodies */}
          <View style={styles.waterBody1} />
          <View style={styles.waterBody2} />

          {/* Location Pins */}
          <View style={styles.locationPin1} />
          <View style={styles.locationPin2} />
          <View style={styles.locationPin3} />
          <View style={styles.locationPin4} />
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#000" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Find a Restaurants"
            placeholderTextColor="#999"
          />
        </View>
      </View>

      {/* Restaurant List */}
      <ScrollView style={styles.restaurantList} contentContainerStyle={styles.listContent}>
        {/* Restaurant Item 1 */}
        <View style={styles.restaurantItem}>
          <View style={styles.restaurantLeft}>
            <Ionicons name="location" size={20} color="#003366" />
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>KFC</Text>
              <Text style={styles.restaurantLocation}>Location</Text>
            </View>
          </View>
          <Image 
            source={require('../../assets/images/kfc-image.jpeg')} 
            style={styles.restaurantImage}
            resizeMode="cover"
          />
        </View>

        {/* Restaurant Item 2 */}
        <View style={styles.restaurantItem}>
          <View style={styles.restaurantLeft}>
            <Ionicons name="location" size={20} color="#003366" />
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>KFC</Text>
              <Text style={styles.restaurantLocation}>Location</Text>
            </View>
          </View>
          <Image 
            source={require('../../assets/images/kfc-image.jpeg')} 
            style={styles.restaurantImage}
            resizeMode="cover"
          />
        </View>

        {/* Restaurant Item 3 */}
        <View style={styles.restaurantItem}>
          <View style={styles.restaurantLeft}>
            <Ionicons name="location" size={20} color="#003366" />
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>KFC</Text>
              <Text style={styles.restaurantLocation}>Location</Text>
            </View>
          </View>
          <Image 
            source={require('../../assets/images/kfc-image.jpeg')} 
            style={styles.restaurantImage}
            resizeMode="cover"
          />
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  // Status Bar
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: '#fff',
  },
  statusTime: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 5,
  },
  // Map Section
  mapSection: {
    height: 400,
    position: 'relative',
    backgroundColor: '#f5f5f5',
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
  },
  mapBackground: {
    flex: 1,
    position: 'relative',
  },
  streetNames: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
  },
  streetName: {
    fontSize: 10,
    color: '#666',
    marginBottom: 15,
    fontWeight: '500',
  },
  waterBody1: {
    position: 'absolute',
    top: 120,
    right: 40,
    width: 60,
    height: 40,
    backgroundColor: '#87CEEB',
    borderRadius: 20,
    opacity: 0.7,
  },
  waterBody2: {
    position: 'absolute',
    bottom: 80,
    left: 60,
    width: 40,
    height: 30,
    backgroundColor: '#87CEEB',
    borderRadius: 15,
    opacity: 0.7,
  },
  locationPin1: {
    position: 'absolute',
    top: 100,
    left: 50,
    width: 12,
    height: 20,
    backgroundColor: '#003366',
    borderRadius: 6,
  },
  locationPin2: {
    position: 'absolute',
    top: 150,
    right: 80,
    width: 12,
    height: 20,
    backgroundColor: '#003366',
    borderRadius: 6,
  },
  locationPin3: {
    position: 'absolute',
    bottom: 120,
    left: 100,
    width: 12,
    height: 20,
    backgroundColor: '#003366',
    borderRadius: 6,
  },
  locationPin4: {
    position: 'absolute',
    bottom: 80,
    right: 60,
    width: 12,
    height: 20,
    backgroundColor: '#003366',
    borderRadius: 6,
  },
  // Search Bar
  searchBarContainer: {
    position: 'absolute',
    top: 350,
    left: 20,
    right: 20,
    zIndex: 10,
  },
  searchBar: {
    backgroundColor: '#fff',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  // Restaurant List
  restaurantList: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 80,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  restaurantItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  restaurantLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  restaurantInfo: {
    marginLeft: 15,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  restaurantLocation: {
    fontSize: 14,
    color: '#999',
  },
  restaurantImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
});
