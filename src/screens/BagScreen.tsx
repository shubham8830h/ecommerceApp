import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import { RootState } from '../store';
import BagItem from '../components/BagItem';

const BagScreen = ({ navigation }: any) => {
  const { items } = useSelector((state: RootState) => state.bag);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const toggleSelectAll = () => {
    if (selectedItems.length === items.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(items.map(item => item.id));
    }
  };

  const toggleSelect = (id: number) => {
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

      {/* Mocking the box image from design */}
      <View style={styles.emptyBoxPlaceholder}>
        <Icon name="package" size={100} color="#ccc" />
      </View>

      <Text style={styles.addItemsText}>Add items to your bag now</Text>
      <TouchableOpacity style={styles.startShoppingButton} onPress={() => navigation.goBack()}>
        <Text style={styles.startShoppingText}>Start shopping</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
        <Icon name="chevron-left" size={24} color="#333" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Bag</Text>
      <TouchableOpacity style={styles.iconButton}>
        <Icon name="heart" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}

      {items.length === 0 ? (
        renderEmptyState()
      ) : (
        <>
          <View style={styles.deliveryBanner}>
            <Icon name="truck" size={24} color="#f5a623" style={{ marginRight: 8 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.deliveryTitle}>Delivering in just 60 min</Text>
              <Text style={styles.deliverySubtitle} numberOfLines={1}>Full address - 29 Aparna Complex, Gurgaon...</Text>
            </View>
            <Icon name="chevron-down" size={20} color="#666" />
          </View>

          <View style={styles.freeDeliveryBanner}>
            <Icon name="check-circle" size={16} color="#4338ca" style={{ marginRight: 8 }} />
            <Text style={styles.freeDeliveryText}>Yay! Your order is eligible for FREE delivery.</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F0F2F4',
  },
  headerTitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 20,
    fontFamily: 'LeagueSpartan-Bold',
    textAlign: 'center',
    flex: 1,
  },
  iconButton: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  oopsText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 24,
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  emptyBoxPlaceholder: {
    width: 200,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  addItemsText: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
    marginBottom: 16,
  },
  startShoppingButton: {
    backgroundColor: '#4338ca',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 24,
    width: '100%',
    alignItems: 'center',
  },
  startShoppingText: {
    color: '#fff',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    fontFamily: 'LeagueSpartan-Bold',
  },
  deliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  deliveryTitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    fontFamily: 'LeagueSpartan-Bold',
    color: '#333',
  },
  deliverySubtitle: {
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  freeDeliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingHorizontal: 16,
  },
  freeDeliveryText: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 14,
    fontFamily: 'LeagueSpartan-Medium',
  },
  deselectAll: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  deselectAllText: {
    color: '#4338ca',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  listContent: {
    padding: 16,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  proceedButton: {
    backgroundColor: '#4338ca',
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  proceedButtonText: {
    color: '#fff',
    fontFamily: 'LeagueSpartan-Regular',
    fontSize: 16,
    fontFamily: 'LeagueSpartan-Bold',
  },
});

export default BagScreen;
