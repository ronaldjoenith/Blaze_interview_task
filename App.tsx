import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import CartScreen from './screens/CartScreen';
import SplashScreen from './screens/SplashScreen';
import ProductScreen from './screens/ProductScreen';
import SuccessScreen from './screens/SuccessScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
         <Stack.Screen
  name="SplashScreen"
  component={SplashScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="ProductScreen"
  component={ProductScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="ProductDetails"
  component={ProductDetailsScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="CartScreen"
  component={CartScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="SuccessScreen"
  component={SuccessScreen}
  options={{ headerShown: false }}
/>

        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
