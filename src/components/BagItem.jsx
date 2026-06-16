import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeFromBag } from '../store/bagSlice';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const BagItem = ({ item, selected, onToggleSelect }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onToggleSelect} style={styles.checkboxContainer}>
        <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
          {selected && <Icon name="check" size={wp('3%')} color="#fff" />}
        </View>
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />

      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{Math.round(item.price * 80)}</Text>
          <Text style={styles.originalPrice}>₹{Math.round(item.price * 80 * 1.5)}</Text>
        </View>
        <Image source={require('../Assets/Images/TryBuy.png')} style={styles.tryBuyImage} resizeMode="contain" />

        <View style={styles.actionRow}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => item.quantity === 1 ? dispatch(removeFromBag(item.id)) : dispatch(decreaseQuantity(item.id))}
            >
              <Icon name={item.quantity === 1 ? "trash-2" : "minus"} size={wp('4%')} color="#333" />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => dispatch(increaseQuantity(item.id))}
            >
              <Icon name="plus" size={wp('4%')} color="#333" />
            </TouchableOpacity>
          </View>
          {item.quantity > 1 && (
            <TouchableOpacity
              style={styles.deleteButtonSide}
              onPress={() => dispatch(removeFromBag(item.id))}
            >
              <Icon name="trash-2" size={wp('4.5%')} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    // backgroundColor: '#F0F2F4',
    borderRadius: wp('2%'),
    padding: wp('3%'),
    marginBottom: hp('2%'),
    alignItems: 'flex-start',
  },
  checkboxContainer: {
    position: 'absolute',
    top: hp('1%'),
    left: wp('3%'),
    zIndex: 10,
  },
  checkbox: {
    width: wp('5%'),
    height: wp('5%'),
    borderRadius: wp('1%'),
    borderWidth: 2,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#4338ca',
    borderColor: '#4338ca',
  },
  image: {
    width: wp('30%'),
    height: hp('20%'),
    borderRadius: wp('2%'),
    backgroundColor: '#E7E7E7',
    marginLeft: wp('2%'),
  },
  infoContainer: {
    flex: 1,
    marginLeft: wp('4%'),
  },
  title: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: hp('0.5%'),
  },
  description: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3%'),
    color: '#666',
    marginBottom: hp('1%'),
    lineHeight: hp('2%'),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('0.5%'),
  },
  price: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('4.5%'),
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginRight: wp('2%'),
  },
  originalPrice: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    color: '#999',
    textDecorationLine: 'line-through',
  },
  tryBuyImage: {
    width: wp('18%'),
    height: hp('3%'),
    marginBottom: hp('1.5%'),
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccd',
    borderRadius: wp('5%'),
    backgroundColor: '#fff',
  },
  quantityButton: {
    padding: wp('2%'),
    paddingHorizontal: wp('3%'),
  },
  quantityText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: wp('3.5%'),
    fontFamily: 'LeagueSpartan-Bold',
    paddingHorizontal: wp('3%'),
    color: '#333',
  },
  deleteButtonSide: {
    padding: wp('2%'),
    marginLeft: wp('4%'),
  },
});

export default BagItem;
