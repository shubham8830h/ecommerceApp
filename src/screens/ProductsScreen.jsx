import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Modal, Image, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import Icon from 'react-native-vector-icons/Feather';
import { useSelector } from 'react-redux';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import ProductCard from '../components/ProductCard';

const ProductsScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [sortBy, setSortBy] = useState('newest'); // default

  // Custom sidebar filter categories
  const filterCategories = [
    'Suggested filters', 'New arrivals', 'Gender', 'Price', 'Brand',
    'Fabric', 'Fit', 'Size', 'Color', 'Discounts', 'Delivery time'
  ];

  const [selectedFilterTab, setSelectedFilterTab] = useState('Gender');
  const [filterGender, setFilterGender] = useState('');

  const { items: bagItems } = useSelector((state) => state.bag);
  const totalItemsInBag = bagItems.reduce((acc, item) => acc + item.quantity, 0);

  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  useEffect(() => {
    fetchProducts();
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

  const getFilteredAndSortedProducts = () => {
    let result = [...products];

    // Simulate gender filtering by using fakestore API categories for now
    if (filterGender === 'Men') {
      result = result.filter(p => p.category === "men's clothing");
    } else if (filterGender === 'Women') {
      result = result.filter(p => p.category === "women's clothing");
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

  const renderSortModal = () => (
    <Modal visible={sortModalVisible} transparent animationType="slide" onRequestClose={() => setSortModalVisible(false)}>
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setSortModalVisible(false)}>
        <TouchableOpacity activeOpacity={1} style={styles.modalContent}>
          <Text style={styles.modalTitleBlue}>Sort by</Text>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('newest'); setSortModalVisible(false); }}>
            <Text style={styles.modalOptionText}>Newest arrivals</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('price-low'); setSortModalVisible(false); }}>
            <Text style={styles.modalOptionText}>Price - low to high</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('price-high'); setSortModalVisible(false); }}>
            <Text style={styles.modalOptionText}>Price - high to low</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalOption} onPress={() => { setSortBy('rating-high'); setSortModalVisible(false); }}>
            <Text style={styles.modalOptionText}>Offers and dicounts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.modalOption, { borderBottomWidth: 0 }]} onPress={() => { setSortBy('best-sellers'); setSortModalVisible(false); }}>
            <Text style={styles.modalOptionText}>Best sellers</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );

  const renderFilterModal = () => (
    <Modal visible={filterModalVisible} transparent animationType="slide" onRequestClose={() => setFilterModalVisible(false)}>
      <TouchableOpacity style={styles.filterModalOverlay} activeOpacity={1} onPress={() => setFilterModalVisible(false)}>
        <TouchableOpacity activeOpacity={1} style={styles.filterModalContent}>
          <View style={styles.filterHeaderRow}>
            <Text style={styles.modalTitleBlue}>Filters</Text>
          </View>

          <View style={styles.filterBody}>
            {/* Left Sidebar */}
            <View style={styles.filterSidebar}>
              <FlatList
                data={filterCategories}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[styles.sidebarTab, selectedFilterTab === item && styles.sidebarTabSelected]}
                    onPress={() => setSelectedFilterTab(item)}
                  >
                    <Text style={[styles.sidebarTabText, selectedFilterTab === item && styles.sidebarTabTextSelected]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            {/* Right Content */}
            <View style={styles.filterContent}>
              {selectedFilterTab === 'Gender' ? (
                <>
                  <Text style={styles.filterContentTitle}>Select gender</Text>
                  <View style={styles.pillContainer}>
                    {['Men', 'Women', 'Boys', 'Girls', 'Unisex'].map(gender => (
                      <TouchableOpacity
                        key={gender}
                        style={[styles.pillButton, filterGender === gender && styles.pillButtonSelected]}
                        onPress={() => setFilterGender(gender)}
                      >
                        <Text style={[styles.pillText, filterGender === gender && styles.pillTextSelected]}>{gender}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              ) : selectedFilterTab === 'Suggested filters' ? (
                <>
                  <Text style={styles.filterContentTitle}>Choose from the mostly used filters</Text>
                  <View style={styles.pillContainer}>
                    {['2 days delivery', 'Brown', 'Under ₹700', '50% off'].map(tag => (
                      <TouchableOpacity key={tag} style={styles.pillButton}>
                        <Text style={styles.pillText}>{tag}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              ) : (
                <Text style={styles.filterContentTitle}>Select {selectedFilterTab}</Text>
              )}
            </View>
          </View>

          <View style={styles.filterActions}>
            <TouchableOpacity style={styles.filterClearBtn} onPress={() => { setFilterGender(''); setFilterModalVisible(false); }}>
              <Text style={styles.filterClearText}>Clear all</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterApplyBtn} onPress={() => setFilterModalVisible(false)}>
              <Text style={styles.filterApplyText}>Apply filter</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4338ca" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar backgroundColor="#F0F2F4" barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="chevron-left" size={24} color="#333" />
        </TouchableOpacity>
        <Image source={require('../Assets/Images/vIcon.png')} style={styles.headerLogo} resizeMode="contain" />
        <Text style={styles.headerTitle}>T-shirts</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="search" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Wishlist')}>
            <Icon name="heart" size={24} color="#333" />
            {wishlistItems && wishlistItems.length > 0 && <View style={styles.wishlistDot} />}
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Bag')}>
            <Icon name="shopping-bag" size={24} color="#333" />
            {totalItemsInBag > 0 && (
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{totalItemsInBag}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.subheader}>
        <Text style={styles.subheaderText}>
          Showing <Text style={styles.subheaderTextBlue}>{displayedProducts.length} results</Text> for <Text style={styles.subheaderTextUnderline}>T-shirts</Text>
        </Text>
      </View>

      <FlatList
        data={displayedProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
        numColumns={2}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.floatingActionBar}>
        <TouchableOpacity style={styles.floatingButton} onPress={() => setSortModalVisible(true)}>
          <Image source={require('../Assets/Images/SortIcon.png')} style={styles.floatingIcon} />
          <Text style={styles.floatingText}>Sort by</Text>
          {sortBy !== 'newest' && <View style={styles.filterDot} />}
        </TouchableOpacity>
        <View style={styles.floatingDivider} />
        <TouchableOpacity style={styles.floatingButton} onPress={() => setFilterModalVisible(true)}>
          <Image source={require('../Assets/Images/FilterIcon.png')} style={styles.floatingIcon} />
          <Text style={styles.floatingText}>Filters</Text>
          {filterGender !== '' && <View style={styles.filterDot} />}
        </TouchableOpacity>
      </View>

      {renderSortModal()}
      {renderFilterModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    backgroundColor: '#F0F2F4',
  },
  headerLogo: {
    width: wp('8%'),
    height: wp('8%'),
    marginLeft: wp('2%'),
  },
  headerTitle: {
    fontFamily: 'LeagueSpartan-Bold',
    fontWeight: '700',
    fontSize: wp('4.5%'), // approx 18px
    marginLeft: wp('2%'),
    flex: 1,
    color: '#333',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: wp('2%'),
    marginLeft: wp('2%'),
    position: 'relative',
  },
  badgeContainer: {
    position: 'absolute',
    top: hp('0.5%'),
    right: wp('0.5%'),
    backgroundColor: 'red',
    borderRadius: wp('2.5%'),
    minWidth: wp('4%'),
    height: wp('4%'),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('1%'),
  },
  badgeText: {
    color: 'white',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('2.5%'),
    fontFamily: 'LeagueSpartan-Bold',
  },
  wishlistDot: {
    position: 'absolute',
    top: hp('0.8%'),
    right: wp('1.5%'),
    backgroundColor: 'red',
    width: wp('2%'),
    height: wp('2%'),
    borderRadius: wp('1%'),
    borderWidth: 1,
    borderColor: '#fff',
  },
  subheader: {
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
    // backgroundColor: '#F0F2F4',
  },
  subheaderText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    color: '#666',
  },
  subheaderTextBlue: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Bold',
  },
  subheaderTextUnderline: {
    fontFamily: 'LeagueSpartan-Bold',
    textDecorationLine: 'underline',
  },
  listContent: {
    padding: wp('2%'),
    paddingBottom: hp('10%'), // Space for floating action bar
  },

  // Floating Action Bar Styles
  floatingActionBar: {
    position: 'absolute',
    bottom: hp('3%'),
    alignSelf: 'center',
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: wp('8%'),
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('1%'),
    alignItems: 'center',
  },
  floatingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.5%'),
    position: 'relative',
  },
  floatingIcon: {
    width: wp('4%'),
    height: wp('4.5%'),
    marginRight: wp('2%'),
  },
  floatingText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
  },
  floatingDivider: {
    width: 1,
    height: hp('3%'),
    backgroundColor: '#ddd',
    marginHorizontal: wp('2%'),
  },
  filterDot: {
    position: 'absolute',
    top: hp('0.2%'),
    right: wp('1%'),
    width: wp('1.5%'),
    height: wp('1.5%'),
    borderRadius: wp('1%'),
    backgroundColor: '#4338ca',
  },

  // Sort Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
    padding: wp('5%'),
    paddingBottom: hp('5%'),
  },
  modalTitleBlue: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4.5%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#4338ca',
    marginBottom: hp('2%'),
  },
  modalOption: {
    paddingVertical: hp('1.5%'),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalOptionText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    color: '#333',
  },

  // Filter Modal Styles
  filterModalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  filterModalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: wp('5%'),
    borderTopRightRadius: wp('5%'),
    height: hp('70%'),
    flexDirection: 'column',
  },
  filterHeaderRow: {
    padding: wp('4%'),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  filterBody: {
    flex: 1,
    flexDirection: 'row',
  },
  filterSidebar: {
    width: wp('35%'),
    backgroundColor: '#f9f9f9',
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },
  sidebarTab: {
    padding: wp('4%'),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sidebarTabSelected: {
    backgroundColor: '#fff',
    borderLeftWidth: 3,
    borderLeftColor: '#4338ca',
  },
  sidebarTabText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    color: '#666',
  },
  sidebarTabTextSelected: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Bold',
  },
  filterContent: {
    flex: 1,
    padding: wp('4%'),
  },
  filterContentTitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: hp('2%'),
  },
  pillContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  pillButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: wp('5%'),
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('4%'),
    marginRight: wp('2%'),
    marginBottom: hp('1.5%'),
    backgroundColor: '#fff',
  },
  pillButtonSelected: {
    borderColor: '#4338ca',
    backgroundColor: '#eef2ff',
  },
  pillText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    color: '#666',
  },
  pillTextSelected: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Bold',
  },
  filterActions: {
    flexDirection: 'row',
    padding: wp('4%'),
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  filterClearBtn: {
    flex: 1,
    padding: hp('1.5%'),
    alignItems: 'center',
  },
  filterClearText: {
    color: '#666',
    fontFamily: 'LeagueSpartan-Bold',
    fontSize: wp('4%'),
  },
  filterApplyBtn: {
    flex: 1,
    backgroundColor: '#4338ca',
    padding: hp('1.5%'),
    borderRadius: wp('2%'),
    alignItems: 'center',
  },
  filterApplyText: {
    color: '#fff',
    fontFamily: 'LeagueSpartan-Bold',
    fontSize: wp('4%'),
  },
});

export default ProductsScreen;
