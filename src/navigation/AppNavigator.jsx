import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductsScreen from '../screens/ProductsScreen';
import BagScreen from '../screens/BagScreen';
import WishlistScreen from '../screens/WishlistScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>

      <Stack.Navigator
        initialRouteName="Products"
        screenOptions={{
          headerShown: false, // We'll build custom headers
        }}
      >
        <Stack.Screen name="Products" component={ProductsScreen} />
        <Stack.Screen name="Bag" component={BagScreen} />
        <Stack.Screen name="Wishlist" component={WishlistScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
