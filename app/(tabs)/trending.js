import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BottomNavBar from '../../components/BottomNavBar';

export default function DealerDetails() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Top Video Section */}
        <View style={styles.videoSection}>
          <Image 
            source={require('../../assets/images/dealer.jpg')} 
            style={styles.videoBackground}
            resizeMode="cover"
          />
           <View style={styles.videoOverlay} />
          {/* Top Trending Video Badge */}
          <View style={styles.trendingBadge}>
            <BlurView intensity={1} style={styles.trendingindicator}>
            <Ionicons name="headset" size={16} color="#fff" />
            <Text style={styles.trendingText}>Top Trending Video</Text>
            </BlurView>
          </View>

          {/* Like Button */}
          <TouchableOpacity style={styles.likeButton}>
            <Ionicons name="heart" size={24} color="#fff" />
          </TouchableOpacity>

          {/* Play Button */}
          <TouchableOpacity style={styles.playButton}>
            <Ionicons name="play" size={30} color="#004599" />
          </TouchableOpacity>

          {/* User Reactions */}
          <View style={styles.reactionsContainer}>
            <View style={styles.reactionIcon}>
              <Text style={styles.reactionEmoji}>👍</Text>
            </View>
            <View style={styles.reactionIcon}>
              <Text style={styles.reactionEmoji}>😐</Text>
            </View>
            <View style={styles.reactionIcon}>
              <Text style={styles.reactionEmoji}>👎</Text>
            </View>
          </View>

          {/* Video Progress Dots */}
          <View style={styles.progressDots}>
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Restaurant Information Card */}
        <View style={styles.infoCard}>
          {/* Restaurant Name */}
          <Text style={styles.restaurantName}>Restaurant Name</Text>
          <Text style={styles.restaurantName}>Cuisine type.</Text>

          {/* Rating and Status */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={styles.ratingText}>4.5 (127 reviews)</Text>
            </View>
            <View style={styles.statusButton1}>
              <Ionicons name="time" size={20} color="#626262" borderColor="#000" borderWidth={0} borderRadius={10} padding={0} />
            </View>
            <View style={styles.statusButton}>
             
              <Text style={styles.statusText}>Open</Text>
            </View>
          </View>

          {/* Location */}
          <View style={styles.infoRow}>
            <Ionicons name="location" size={16} color="#666" />
            <Text style={styles.infoText}>123 Main St, Springfield, IL 62701</Text>
          </View>

          {/* Phone */}
          <View style={styles.infoRow}>
            <Ionicons name="call" size={16} color="#666" />
            <Text style={styles.infoText}>+123 456 7890</Text>
          </View>

          {/* Google Map Button */}
          <TouchableOpacity style={styles.mapButton}>
            <Image 
              source={require('../../assets/images/map1.png')} 
              style={styles.mapButtonBackground}
              resizeMode="cover"
            />
            <View style={styles.mapButtonOverlay} />
            <View style={styles.mapButtonContent}>
              <Ionicons name="map" size={20} color="#fff" />
              <Text style={styles.mapButtonText}>Google Map</Text>
            </View>
          </TouchableOpacity>

          {/* Opening Hours */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Opening Hours</Text>
            <View style={styles.hoursRow}>
              <Text style={styles.dayText}>Monday</Text>
              <Text style={styles.timeText}>08AM - 08PM</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.dayText}>Tuesday</Text>
              <Text style={styles.timeText}>08AM - 08PM</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.dayText}>Wednesday</Text>
              <Text style={styles.timeText}>08AM - 08PM</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.dayText}>Thursday</Text>
              <Text style={styles.timeText}>08AM - 08PM</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.dayText}>Friday</Text>
              <Text style={styles.timeText}>Closed</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.dayText}>Saturday</Text>
              <Text style={styles.timeText}>08AM - 08PM</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.dayText}>Sunday</Text>
              <Text style={styles.timeText}>10AM - 05PM</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle1}>Description</Text>
            <Text style={styles.descriptionText}>
              We are well-known spare parts brands such as Bosch, Denso, Continental, Mahle, NGK, A C Delco, Brembo, Hyundai Mobis and many more. We provide high-quality automotive parts and accessories for all major vehicle brands.
            </Text>
            <Text style={styles.descriptionText}>
              Our extensive inventory includes engine parts, brake systems, electrical components, and more. We ensure all our products meet the highest standards of quality and reliability for your vehicle.
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="call" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Call Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="share" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Share Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <BottomNavBar activePage="trending" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 120,
  },
  // Video Section
  videoSection: {
    height: 300,
    position: 'relative',
  },
  videoBackground: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  trendingBadge: {
    position: 'absolute',
    top: 35,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trendingindicator: {
    backgroundColor: 'rgba(242, 240, 240, 0.32)',
    // backgroundColor: 'transparent',
    position: 'absolute',
    bottom: -20,
    left: 3,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 6,
    overflow: 'hidden',
  },
  trendingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  likeButton: {
    position: 'absolute',
    top: 35,
    right: 20,
    padding: 8,
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -30 }, { translateY: -30 }],
    width: 60,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  reactionsContainer: {
    position: 'absolute',
    bottom: 60,
    right: 20,
    flexDirection: 'row',
    gap: 3,
  },
  reactionIcon: {
    width: 32,
    height: 32,
    borderColor: '#004599',
    borderWidth: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    marginRight: -10,
    marginTop: 10,
    marginBottom: -35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reactionEmoji: {
    fontSize: 16,
  },
  progressDots: {
    position: 'absolute',
    bottom: 40,
    left: '53%',
    transform: [{ translateX: -30 }],
    flexDirection: 'row',
    gap: 8,
    opacity: 0.5,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  // Info Card
  infoCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    marginTop: -20,
  },
  restaurantName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 35,
    marginTop: -15,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    left: 40,
  },
  ratingText: {
    fontSize: 18,
    color: '#626262',
  },
  statusButton: {
    backgroundColor: '#004599',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 3.5,
    left: -60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusButton1: {
    backgroundColor: 'transparent',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 6,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '500',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
    left: 40,
  },
  infoText: {
    fontSize: 18,
    color: '#666',
    flex: 1,
  },
  mapButton: {
    borderRadius: 25,
    paddingHorizontal: 0,
    width: '90%',
    alignSelf: 'center',
    marginVertical: 15,
    position: 'relative',
    overflow: 'hidden',
  },
  mapButtonBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  mapButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    left: 100,
    paddingVertical: 50,
  },
  mapButtonText: {
    fontSize: 25,
    color: '#fff',
    fontWeight: '500',
  },
  mapButtonOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  // Sections
  section: {
    marginTop: 20,
    left: 60,
  },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#0365FF',
      marginBottom: 15,
      left: -20,
    },
    sectionTitle1: {
      fontSize: 18,
      fontWeight: '600',
      color: '#0365FF',
      marginBottom: 15,
      left: -55,
    },  
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#fff',
  },
  dayText: {
    fontSize: 18,
    color: '#000',
    left: -20,
  },
  timeText: {
    fontSize: 18,
    color: '#000',
    left: -120,
  },
  descriptionText: {
    fontSize: 18,
    color: '#000',
    lineHeight: 20,
    marginBottom: 10,
    left: -55,
  },
  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 30,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#004599',
    borderRadius: 12,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
