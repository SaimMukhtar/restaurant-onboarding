import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import BottomNavBar from '../../components/BottomNavBar';
import FilterModal from '../../components/FilterModal';


export default function Home() {
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [heartStates, setHeartStates] = useState([false, false, false]);

  const toggleHeart = (index) => {
    const newHeartStates = [...heartStates];
    newHeartStates[index] = !newHeartStates[index];
    setHeartStates(newHeartStates);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContent} contentContainerStyle={styles.contentContainer}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.userProfile}>
          <View style={styles.avatarContainer}>
            <Image 
              source={require('../../assets/images/user-avatar.png')} 
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.onlineIndicator} />
          </View>
          <Text style={styles.welcomeText}>Welcome to TasteSphere</Text>
        </View>
        <TouchableOpacity style={styles.settingsButton} onPress={() => router.push('/(tabs)/settings')}>
          <Ionicons name="settings-outline" size={24} color="#1E232C" />
        </TouchableOpacity>
      </View>

      {/* Search Section */}
      <View style={styles.searchSection}>
        <TouchableOpacity style={styles.searchContainer} onPress={() => router.push('/(tabs)/find-restaurant')}>
          <Ionicons name="search" size={20} color="#000" style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>Search for Restaurants</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilterModal(true)}>
          <Ionicons name="options" size={18} color="#666" />
          <Text style={styles.filterText}>Filter</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Modal */}
      <FilterModal 
        visible={showFilterModal} 
        onClose={() => setShowFilterModal(false)} 
      />

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Top Trending Restaurants near you</Text>

      {/* Restaurant Cards */}
      <View style={styles.restaurantList}>
        {/* KFC Card 1 */}
        <View style={styles.restaurantItem}>
          <View style={styles.imageCard}>
            <Image 
              source={require('../../assets/images/kfc-image.jpeg')} 
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={styles.imageOverlay} />
            <View style={styles.reactionIcons}>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>👍</Text>
              </View>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>😊</Text>
              </View>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>👎</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.heartIcon} onPress={() => toggleHeart(0)}>
              <Ionicons name={heartStates[0] ? "heart" : "heart-outline"} size={20} color={heartStates[0] ? "#003366" : "#fff"} />
            </TouchableOpacity>
            <BlurView intensity={20} style={styles.videoIndicator}>
              <Ionicons name="headset" size={16} color="#fff" />
              <Text style={styles.videoText}>Top Trending Video</Text>
            </BlurView>
            <TouchableOpacity style={styles.playButtonRight}>
              <Ionicons name="play" size={16} color="#003366" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.cardHeader}>
            <Text style={styles.restaurantName}>KFC</Text>
            <Image source={require('../../assets/images/shield.png')} style={styles.shieldIcon} resizeMode="contain" />
          </View>
          <View style={styles.restaurantTags}>
            <Text style={styles.tagOpen}>Open</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Fastfood</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Chicken</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Rice</Text>
          </View>
          <View style={styles.restaurantInfo}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#fff" />
              <Text style={styles.ratingText}>4.0</Text>
            </View>
            <View style={styles.distanceContainer}>
              <Ionicons name="location-outline" size={14} color="#999" />
              <Text style={styles.distanceText}>3.0 km</Text>
            </View>
            <View style={styles.shippingContainer}>
              <Ionicons name="cash-outline" size={14} color="#999" />
              <Text style={styles.shippingText}>Free shipping</Text>
            </View>
          </View>
        </View>

        {/* KFC Card 2 */}
        <View style={styles.restaurantItem}>
          <View style={styles.imageCard}>
            <Image 
              source={require('../../assets/images/kfc-image.jpeg')} 
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={styles.imageOverlay} />
            <View style={styles.reactionIcons}>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>👍</Text>
              </View>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>😊</Text>
              </View>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>👎</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.heartIcon} onPress={() => toggleHeart(1)}>
              <Ionicons name={heartStates[1] ? "heart" : "heart-outline"} size={20} color={heartStates[1] ? "#003366" : "#fff"} />
            </TouchableOpacity>
            <BlurView intensity={20} style={styles.videoIndicator}>
              <Ionicons name="headset" size={16} color="#fff" />
              <Text style={styles.videoText}>Top Trending Video</Text>
            </BlurView>
            <TouchableOpacity style={styles.playButtonRight}>
              <Ionicons name="play" size={16} color="#003366" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.cardHeader}>
            <Text style={styles.restaurantName}>KFC</Text>
            <Image source={require('../../assets/images/shield.png')} style={styles.shieldIcon} resizeMode="contain" />
          </View>
          <View style={styles.restaurantTags}>
            <Text style={styles.tagOpen}>Open</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Fastfood</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Chicken</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Rice</Text>
          </View>
          <View style={styles.restaurantInfo}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#fff" />
              <Text style={styles.ratingText}>4.0</Text>
            </View>
            <View style={styles.distanceContainer}>
              <Ionicons name="location-outline" size={14} color="#999" />
              <Text style={styles.distanceText}>3.0 km</Text>
            </View>
            <View style={styles.shippingContainer}>
              <Ionicons name="cash-outline" size={14} color="#999" />
              <Text style={styles.shippingText}>Free shipping</Text>
            </View>
          </View>
        </View>

        {/* KFC Card 3 */}
        <View style={styles.restaurantItem}>
          <View style={styles.imageCard}>
            <Image 
              source={require('../../assets/images/kfc-image.jpeg')} 
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={styles.imageOverlay} />
            <View style={styles.reactionIcons}>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>👍</Text>
              </View>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>😊</Text>
              </View>
              <View style={styles.reactionIcon}>
                <Text style={styles.reactionEmoji}>👎</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.heartIcon} onPress={() => toggleHeart(2)}>
              <Ionicons name={heartStates[2] ? "heart" : "heart-outline"} size={20} color={heartStates[2] ? "#003366" : "#fff"} />
            </TouchableOpacity>
            <BlurView intensity={20} style={styles.videoIndicator}>
              <Ionicons name="headset" size={16} color="#fff" />
              <Text style={styles.videoText}>Top Trending Video</Text>
            </BlurView>
            <TouchableOpacity style={styles.playButtonRight}>
              <Ionicons name="play" size={16} color="#003366" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.cardHeader}>
            <Text style={styles.restaurantName}>KFC</Text>
            <Image source={require('../../assets/images/shield.png')} style={styles.shieldIcon} resizeMode="contain" />
          </View>
          <View style={styles.restaurantTags}>
            <Text style={styles.tagOpen}>Open</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Fastfood</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Chicken</Text>
            <Text style={styles.tagSeparator}>•</Text>
            <Text style={styles.tag}>Rice</Text>
          </View>
          <View style={styles.restaurantInfo}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color="#fff" />
              <Text style={styles.ratingText}>4.0</Text>
            </View>
            <View style={styles.distanceContainer}>
              <Ionicons name="location-outline" size={14} color="#999" />
              <Text style={styles.distanceText}>3.0 km</Text>
            </View>
            <View style={styles.shippingContainer}>
              <Ionicons name="cash-outline" size={14} color="#999" />
              <Text style={styles.shippingText}>Free shipping</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Navigation Bar */}
      <BottomNavBar activePage="home" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#fff',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E232C',
  },
  settingsButton: {
    padding: 8,
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 30,
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 0,
    borderColor: '#003366',
    border: "0.5px solid rgba(0,0,0,0.1)",
    boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.2)",
    paddingHorizontal: 15,
    marginRight: 5,
    height: 50,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 16,
    color: '#999',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8F9',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 30,
  },
  filterText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#000',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E232C',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  restaurantList: {
    paddingHorizontal: 20,
  },
  restaurantItem: {
    backgroundColor: 'transparent',
    borderRadius: 15,
    marginBottom: 20,
  },
  imageCard: {
    position: 'relative',
    height: 160,
    borderRadius: 15,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  reactionIcons: {
    position: 'absolute',
    top: 15,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  reactionIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -8,
    borderWidth: 2,
    borderColor: '#003366',
  },
  reactionEmoji: {
    fontSize: 16,
  },
  heartIcon: {
    position: 'absolute',
    top: 15,
    right: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoIndicator: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    position: 'absolute',
    bottom: 15,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 6,
    overflow: 'hidden',
  },
  videoText: {
    fontFamily: 'Outfit',
    fontWeight: '400',
    fontStyle: 'normal',
    fontSize: 12,
    lineHeight: 13,
    letterSpacing: 0.6,
    textAlign: 'center',
    color: '#fff',
    marginLeft: 5,
    width: 118,
    height: 11,
  },
  playButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonRight: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 10,
  },
  restaurantName: {
    fontFamily: 'DM Sans',
    fontWeight: '500',
    fontSize: 20,
    lineHeight: 20,
    letterSpacing: 0.44,
    color: '#1E232C',
    marginRight: 4,
  },
  restaurantTags: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tag: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  tagOpen: {
    fontSize: 14,
    color: '#00875A',
    fontWeight: '500',
  },
  tagSeparator: {
    fontSize: 14,
    color: '#999',
    marginHorizontal: 8,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#003366',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 12,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  distanceText: {
    color: '#000',
    fontSize: 12,
    marginLeft: 4,
  },
  shippingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shippingText: {
    color: '#000',
    fontSize: 12,
    marginLeft: 4,
  },
  bottomNavigation: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    backgroundColor: '#003366',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
  },
  navItemActive: {
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
  },
  navTextActive: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  navText: {
    color: '#999',
    fontSize: 12,
    marginTop: 4,
  },
  shieldIcon: {
    width: 24,
    height: 24,
  },

});
