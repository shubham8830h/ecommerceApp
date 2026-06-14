import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import ProductCard from '../components/ProductCard';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const WishlistScreen = ({ navigation }) => {
  const { items } = useSelector(state => state.wishlist);

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
        <Icon name="chevron-left" size={wp('6%')} color="#333" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Wishlist</Text>
      <View style={{ width: wp('10%') }} />
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Icon name="heart" size={wp('15%')} color="#ccc" style={{ marginBottom: hp('3%') }} />
      <Text style={styles.emptyTitle}>Your Wishlist is empty</Text>
      <Text style={styles.emptySubtitle}>Save items that you like in your wishlist.</Text>
      <TouchableOpacity style={styles.continueButton} onPress={() => navigation.goBack()}>
        <Text style={styles.continueButtonText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {renderHeader()}
      {items.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ProductCard product={item} />}
          numColumns={2}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.5%'),
    backgroundColor: '#F0F2F4',
  },
  iconButton: {
    padding: wp('2%'),
  },
  headerTitle: {
    fontFamily: 'LeagueSpartan-Bold',
    fontWeight: '700',
    fontSize: wp('4.5%'), // approx 18px
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  listContent: {
    padding: wp('2%'),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp('5%'),
  },
  emptyTitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('5%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: hp('1%'),
  },
  emptySubtitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    color: '#666',
    textAlign: 'center',
    marginBottom: hp('4%'),
  },
  continueButton: {
    backgroundColor: '#4338ca',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('8%'),
    borderRadius: wp('6%'),
  },
  continueButtonText: {
    color: '#fff',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    fontFamily: 'LeagueSpartan-Bold',
  },
});

export default WishlistScreen;
