import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FilterModal({ visible, onClose }) {
  const [activeTab, setActiveTab] = useState('Category');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSort, setSelectedSort] = useState('Recomended');
  const [priceRange, setPriceRange] = useState(7.5); // Default to middle value

  const categories = [
    { id: 'sandwich', name: 'Sandwich', icon: '🍔' },
    { id: 'pizza', name: 'Pizza', icon: '🍕' },
    { id: 'burgers', name: 'Burgers', icon: '🍔' },
  ];

  const sortOptions = [
    { id: 'recomended', name: 'Recomended', icon: 'bookmark' },
    { id: 'fastest', name: 'Fastest Delivery', icon: 'time' },
  ];

  const handleComplete = () => {
    onClose();
  };

  const renderCategoryTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.categoryGrid}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryItem,
              selectedCategory === category.id && styles.categoryItemSelected
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <View style={[
              styles.categoryIcon,
              selectedCategory === category.id && styles.categoryIconSelected
            ]}>
              <Text style={styles.categoryEmoji}>{category.icon}</Text>
            </View>
            <Text style={[
              styles.categoryText,
              selectedCategory === category.id && styles.categoryTextSelected
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderSortTab = () => (
    <View style={styles.tabContent}>
      {sortOptions.map((option) => (
        <TouchableOpacity
          key={option.id}
          style={styles.sortOption}
          onPress={() => setSelectedSort(option.name)}
        >
          <View style={styles.sortOptionLeft}>
            <Ionicons 
              name={option.icon} 
              size={20} 
              color="#666" 
              style={styles.sortIcon}
            />
            <Text style={styles.sortText}>{option.name}</Text>
          </View>
          {selectedSort === option.name && (
            <View style={styles.checkmark}>
              <Ionicons name="checkmark" size={16} color="#fff" />
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderPriceTab = () => (
    <View style={styles.tabContent}>
      <Text style={styles.priceTitle}>Max Delivery Fee</Text>
      <View style={styles.priceSliderContainer}>
        <View style={styles.priceSlider}>
          <View style={styles.priceTrack}>
            <View 
              style={[
                styles.priceTrackActive, 
                { width: `${((priceRange - 5) / 5) * 100}%` }
              ]} 
            />
          </View>
          <View 
            style={[
              styles.priceThumb,
              { left: `${((priceRange - 5) / 5) * 100}%` }
            ]}
          />
        </View>
        <View style={styles.priceLabels}>
          <Text style={styles.priceLabel}>$ 5.00</Text>
          <Text style={styles.priceLabel}>$ 10.00</Text>
        </View>
        <Text style={styles.currentPrice}>$ {priceRange.toFixed(2)}</Text>
      </View>
    </View>
  );

  if (!visible) return null;

  return (
    <View style={styles.modalContainer}>
        {/* Filter Tabs */}
        <View style={styles.filterTabs}>
          <TouchableOpacity 
            style={styles.filterTab} 
            onPress={() => setActiveTab('Category')}
          >
            <Text style={[
              styles.filterTabText,
              activeTab === 'Category' && styles.filterTabTextActive
            ]}>
              Category
            </Text>
            {activeTab === 'Category' && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.filterTab} 
            onPress={() => setActiveTab('Sort by')}
          >
            <Text style={[
              styles.filterTabText,
              activeTab === 'Sort by' && styles.filterTabTextActive
            ]}>
              Sort by
            </Text>
            {activeTab === 'Sort by' && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.filterTab} 
            onPress={() => setActiveTab('Price')}
          >
            <Text style={[
              styles.filterTabText,
              activeTab === 'Price' && styles.filterTabTextActive
            ]}>
              Price
            </Text>
            {activeTab === 'Price' && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        <ScrollView style={styles.tabContainer} showsVerticalScrollIndicator={false}>
          {activeTab === 'Category' && renderCategoryTab()}
          {activeTab === 'Sort by' && renderSortTab()}
          {activeTab === 'Price' && renderPriceTab()}
        </ScrollView>

        {/* Complete Button */}
        <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
          <Text style={styles.completeButtonText}>Complete</Text>
        </TouchableOpacity>
      </View>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginHorizontal: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 1000,
  },
  filterTabs: {
    flexDirection: 'row',
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#F7F8F9',
  },
  filterTab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  filterTabText: {
    fontSize: 16,
    color: '#8391A1',
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: '#003366',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -1,
    width: '100%',
    height: 2,
    backgroundColor: '#003366',
  },
  tabContainer: {
    flex: 1,
  },
  tabContent: {
    paddingBottom: 20,
  },
  // Category Styles
  categoryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  categoryItem: {
    alignItems: 'center',
    marginBottom: 20,
    width: '30%',
  },
  categoryItemSelected: {
    // Selected state styling
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryIconSelected: {
    backgroundColor: '#003366',
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  categoryTextSelected: {
    color: '#003366',
    fontWeight: '600',
  },
  // Sort Styles
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 10,
  },
  sortOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortIcon: {
    marginRight: 15,
  },
  sortText: {
    fontSize: 16,
    color: '#333',
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#003366',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Price Styles
  priceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#003366',
    marginBottom: 20,
  },
  priceSliderContainer: {
    alignItems: 'center',
  },
  priceSlider: {
    width: '100%',
    height: 40,
    position: 'relative',
    justifyContent: 'center',
  },
  priceTrack: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    position: 'relative',
  },
  priceTrackActive: {
    height: 6,
    backgroundColor: '#FF6B35',
    borderRadius: 3,
    position: 'absolute',
    left: 0,
  },
  priceThumb: {
    position: 'absolute',
    width: 20,
    height: 20,
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    top: 10,
    marginLeft: -10,
  },
  priceLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#003366',
    marginTop: 15,
  },
  // Complete Button
  completeButton: {
    backgroundColor: '#003366',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
