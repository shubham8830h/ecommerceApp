import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToBag } from '../store/bagSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import Icon from 'react-native-vector-icons/Ionicons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(state => state.wishlist.items);

  const isLiked = wishlistItems.some(item => item.id === product.id);

  // For visual matching with design, calculate a fake original price and discount
  const originalPrice = Math.round(product.price * 80 * 2.5);
  const discountedPrice = Math.round(product.price * 80);
  const discountPercent = Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);

  // Extract a fake brand from the title (first word)
  const brand = product.title.split(' ')[0];

  const handleProductPress = () => {
    dispatch(addToBag(product));
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleProductPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        <TouchableOpacity style={styles.wishlistButton} onPress={handleToggleWishlist}>
          <Icon
            name={isLiked ? "heart" : "heart-outline"}
            size={wp('6%')}
            color={isLiked ? "red" : "#666"}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.info}>
        <Text style={styles.brandText} numberOfLines={1}>{brand}</Text>
        <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        <View style={styles.priceContainer}>
          <View style={styles.priceLeft}>
            <Text style={styles.price}>₹{discountedPrice}</Text>
            <View style={styles.originalPriceRow}>
              <Text style={styles.originalPrice}>₹{originalPrice}</Text>
              <Text style={styles.discountText}>{discountPercent}% OFF</Text>
            </View>
          </View>
          <View style={styles.tryBuyContainer}>
            <Image source={require('../Assets/Images/TryBuy.png')} style={styles.tryBuyImage} resizeMode="contain" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    flex: 1,
    margin: wp('1%'),
    borderRadius: wp('2%'),
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 0.8, // Make image taller like in the design
    // backgroundColor: '#F0F2F4',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  wishlistButton: {
    position: 'absolute',
    top: hp('1%'),
    right: wp('2%'),
    padding: wp('1%'),
  },
  info: {
    padding: wp('2%'),
  },
  brandText: {
    fontFamily: 'LeagueSpartan-Bold',
    fontWeight: '700',
    fontSize: wp('4.5%'), // approx 18px
    color: '#333',
    marginBottom: hp('0.5%'),
  },
  title: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3%'),
    color: '#666',
    marginBottom: hp('1%'),
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: hp('0.5%'),
  },
  priceLeft: {
    flexDirection: 'column',
  },
  originalPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('0.5%'),
  },
  price: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.8%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
  },
  originalPrice: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3%'),
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: wp('1.5%'),
  },
  discountText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#4338ca', // Blue discount text
  },
  tryBuyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  tryBuyImage: {
    width: wp('12%'),
    height: hp('2%'),
  },
});

export default ProductCard;
