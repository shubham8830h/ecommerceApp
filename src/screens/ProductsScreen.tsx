import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, SafeAreaView } from 'react-native';
import axios from 'axios';
import Icon from 'react-native-vector-icons/Feather';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

const ProductsScreen = ({ navigation }: any) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [sortBy, setSortBy] = useState<string>('newest'); // default
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const getFilteredAndSortedProducts = () => {
    let result = [...products];
    if (filterCategory !== 'all') {
      result = result.filter(p => p.category === filterCategory);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-high') {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }
    return result;
  };

  const displayedProducts = getFilteredAndSortedProducts();

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconButton}>
        <Icon name="chevron-left" size={24} color="#333" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Products</Text>
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="search" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="heart" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Bag')}>
          <Icon name="shopping-bag" size={24} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderSortModal = () => {
    if (!sortModalVisible) return null;
    return (
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Sort by</Text>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('newest'); setSortModalVisible(false); }}>
            <Text style={[styles.modalOptionText, sortBy === 'newest' && styles.modalOptionSelected]}>Newest arrivals</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('price-low'); setSortModalVisible(false); }}>
            <Text style={[styles.modalOptionText, sortBy === 'price-low' && styles.modalOptionSelected]}>Price - low to high</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('price-high'); setSortModalVisible(false); }}>
            <Text style={[styles.modalOptionText, sortBy === 'price-high' && styles.modalOptionSelected]}>Price - high to low</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('rating-high'); setSortModalVisible(false); }}>
            <Text style={[styles.modalOptionText, sortBy === 'rating-high' && styles.modalOptionSelected]}>Rating - high to low</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalCloseButton} onPress={() => setSortModalVisible(false)}>
            <Text style={styles.modalCloseText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderFilterModal = () => {
    if (!filterModalVisible) return null;
    return (
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { height: '80%' }]}>
          <Text style={styles.modalTitle}>Filters</Text>
          <View style={{ flex: 1 }}>
            <TouchableOpacity style={styles.modalOption} onPress={() => setFilterCategory('all')}>
              <Text style={[styles.modalOptionText, filterCategory === 'all' && styles.modalOptionSelected]}>All Categories</Text>
            </TouchableOpacity>
            {categories.map(cat => (
              <TouchableOpacity key={cat} style={styles.modalOption} onPress={() => setFilterCategory(cat)}>
                <Text style={[styles.modalOptionText, filterCategory === cat && styles.modalOptionSelected]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.filterActions}>
            <TouchableOpacity style={styles.filterClearBtn} onPress={() => { setFilterCategory('all'); setFilterModalVisible(false); }}>
              <Text style={styles.filterClearText}>Clear all</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterApplyBtn} onPress={() => setFilterModalVisible(false)}>
              <Text style={styles.filterApplyText}>Apply filter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4338ca" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionButton} onPress={() => setSortModalVisible(true)}>
          <Icon name="list" size={18} color="#333" style={styles.actionIcon} />
          <Text style={styles.actionText}>Sort</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => setFilterModalVisible(true)}>
          <Icon name="filter" size={18} color="#333" style={styles.actionIcon} />
          <Text style={styles.actionText}>Filter</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={displayedProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
        numColumns={2}
        contentContainerStyle={styles.listContent}
      />
      {renderSortModal()}
      {renderFilterModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F4',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F0F2F4',
  },
  headerTitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 20,
    fontFamily: 'LeagueSpartan-Bold',
    marginLeft: 16,
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
  },
  actionRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRightWidth: 1,
    borderColor: '#e0e0e0',
  },
  actionIcon: {
    marginRight: 8,
  },
  actionText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  listContent: {
    padding: 8,
  },
  modalOverlay: {
    ...StyleSheet.absoluteFill as any,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
    minHeight: 300,
  },
  modalTitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 18,
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: 16,
  },
  modalOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalOptionText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    color: '#333',
  },
  modalOptionSelected: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Bold',
  },
  modalCloseButton: {
    marginTop: 16,
    alignItems: 'center',
    padding: 12,
  },
  modalCloseText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    color: '#666',
  },
  filterActions: {
    flexDirection: 'row',
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 16,
  },
  filterClearBtn: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4338ca',
    borderRadius: 24,
    marginRight: 8,
  },
  filterClearText: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    fontFamily: 'LeagueSpartan-Bold',
  },
  filterApplyBtn: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#4338ca',
    borderRadius: 24,
    marginLeft: 8,
  },
  filterApplyText: {
    color: '#fff',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    fontFamily: 'LeagueSpartan-Bold',
  },
});

export default ProductsScreen;

