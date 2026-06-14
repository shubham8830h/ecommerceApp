import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import BagItem from '../components/BagItem';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { toggleSelect, toggleSelectAll } from '../store/bagSlice';

const BagScreen = ({ navigation }) => {
  const { items } = useSelector((state) => state.bag);
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleSelectAll = () => {
    if (selectedItems.length === items.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(items.map(item => item.id));
    }
  };

  const toggleSelect = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const selectedTotal = items
    .filter(item => selectedItems.includes(item.id))
    .reduce((total, item) => total + item.price * item.quantity * 80, 0);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.oopsText}>OOPS <Icon name="frown" size={24} /></Text>
      <Text style={styles.emptySubtitle}>Your bag is empty.</Text>

      <View style={styles.emptyBoxPlaceholder}>
        <Image source={require('../Assets/Images/EmptyCart.png')} style={{ width: 150, height: 150 }} resizeMode="contain" />
      </View>

      <Text style={styles.addItemsText}>Add items to your bag now</Text>
      <TouchableOpacity style={styles.startShoppingButton} onPress={() => navigation.goBack()}>
        <Text style={styles.startShoppingText}>Start shopping</Text>
      </TouchableOpacity>
    </View>
  );

  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
        <Icon name="chevron-left" size={24} color="#333" />
      </TouchableOpacity>
      <Image source={require('../Assets/Images/vIcon.png')} style={{ width: 30, height: 30, marginLeft: 8 }} resizeMode="contain" />
      <Text style={styles.headerTitle}>Bag</Text>
      <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Wishlist')}>
        <Icon name="heart" size={24} color="#333" />
        {wishlistItems && wishlistItems.length > 0 && <View style={styles.wishlistDot} />}
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar backgroundColor="#F0F2F4" barStyle="dark-content" />
      {renderHeader()}

      {items.length === 0 ? (
        renderEmptyState()
      ) : (
        <>
          <View style={styles.deliveryBanner}>
            <View style={styles.deliveryIconWrapper}>
              <Image source={require('../Assets/Images/Icondelivery.png')} style={{ width: 40, height: 40 }} resizeMode="contain" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.deliveryTitle}>Delivering in just 60 min</Text>
              <Text style={styles.deliverySubtitle} numberOfLines={1}>Full address - 29 Aparna Complex, Gurgaon...</Text>
            </View>
            <Icon name="chevron-down" size={20} color="#666" />
          </View>

          <View style={styles.freeDeliveryBanner}>
            <Image source={require('../Assets/Images/vIcon.png')} style={{ width: 16, height: 16, marginRight: 8 }} resizeMode="contain" />
            <Text style={styles.freeDeliveryText}>Yayy! Your order is eligible for FREE delivery.</Text>
          </View>

          <TouchableOpacity style={styles.deselectAll} onPress={toggleSelectAll}>
            <Text style={styles.deselectAllText}>
              {selectedItems.length === items.length ? 'Deselect all items' : 'Select all items'}
            </Text>
          </TouchableOpacity>

          <FlatList
            data={items}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <BagItem
                item={item}
                selected={selectedItems.includes(item.id)}
                onToggleSelect={() => toggleSelect(item.id)}
              />
            )}
            contentContainerStyle={styles.listContent}
          />

          <View style={styles.footer}>
            <TouchableOpacity style={styles.proceedButton}>
              <Text style={styles.proceedButtonText}>Proceed to pay</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    backgroundColor: '#F0F2F4',
  },
  headerTitle: {
    fontFamily: 'LeagueSpartan-Medium',
    fontFamily: 'LeagueSpartan-Medium',
    fontSize: wp('5.8%'), // approx 21.58px
    textAlign: 'center',
    marginLeft: wp('2%'),
    flex: 1,
    color: '#333',
  },
  iconButton: {
    padding: wp('2%'),
    position: 'relative',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp('5%'),
  },
  oopsText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('5%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: hp('1%'),
  },
  emptySubtitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    color: '#666',
    marginBottom: hp('3%'),
  },
  emptyBoxPlaceholder: {
    width: wp('30%'),
    height: wp('30%'),
    backgroundColor: '#F0F2F4',
    borderRadius: wp('2%'),
    marginBottom: hp('3%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  addItemsText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4.5%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: hp('2%'),
  },
  startShoppingButton: {
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('6%'),
    borderWidth: 1,
    borderColor: '#4338ca',
    borderRadius: wp('2%'),
  },
  startShoppingText: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    fontFamily: 'LeagueSpartan-Bold',
  },
  deliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp('4%'),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  deliveryIconWrapper: {
    padding: wp('2%'),
    backgroundColor: '#f9f9f9',
    borderRadius: wp('2%'),
  },
  deliveryTitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
  },
  deliverySubtitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3%'),
    color: '#666',
  },
  freeDeliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp('4%'),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  freeDeliveryText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Bold',
  },
  deselectAll: {
    padding: wp('4%'),
  },
  deselectAllText: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Bold',
    fontSize: wp('3.5%'),
  },
  listContent: {
    paddingHorizontal: wp('4%'),
    paddingBottom: hp('2%'),
  },
  footer: {
    padding: wp('4%'),
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  proceedButton: {
    backgroundColor: '#4338ca',
    borderRadius: wp('8%'),
    paddingVertical: hp('2%'),
    alignItems: 'center',
  },
  proceedButtonText: {
    color: '#fff',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    fontFamily: 'LeagueSpartan-Bold',
  },
  checkoutText: {
    color: '#fff',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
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
    borderColor: '#F0F2F4',
  },
});

export default BagScreen;
