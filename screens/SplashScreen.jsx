import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';

const SplashScreen = ({ navigation }) => {
  const logoScale = useRef(new Animated.Value(0)).current;
  const fadeText = useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();

  useEffect(() => {
    Animated.sequence([
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeText, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    const loadCart = async () => {
    try {
      const stored = await AsyncStorage.getItem('cart');
      const parsed = stored ? JSON.parse(stored) : [];
      dispatch({ type: 'SET_CART_FROM_STORAGE', payload: parsed });
    } catch (err) {
      console.log('Error loading cart:', err);
    } finally {
      setTimeout(() => navigation.replace('ProductScreen'), 2500);
    }
  };
  loadCart();
  }, []);

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#fff',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Animated.Image
        source={require('../assets/logo.jpg')}
        resizeMode="contain"
        style={{
          width: '45%',
          height: '25%',
          marginBottom: '5%',
          transform: [
            {
              scale: logoScale.interpolate({
                inputRange: [0, 1],
                outputRange: [0.5, 1],
              }),
            },
          ],
        }}
      />
      <Animated.Text style={{
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        opacity: fadeText
      }}>
        Welcome to Our Online Shop
      </Animated.Text>
    </View>
  );
};

export default SplashScreen;
