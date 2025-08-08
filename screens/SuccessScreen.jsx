import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import LottieView from 'lottie-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { clearCart } from '../redux/actions/cartActions'; 

export default function SuccessScreen({ navigation }) {
  const dispatch = useDispatch();

  useEffect(() => {
    
    dispatch(clearCart());
    AsyncStorage.removeItem('cartItems');
    
    const timeout = setTimeout(() => {
      navigation.navigate('ProductScreen');
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../assets/success.json')} 
        autoPlay
        loop={false}
        style={{ width: 300, height: 300 }}
      />
      <Text style={styles.text}>Order placed successfully!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff'
  },
  text: {
    fontSize: 20, fontWeight: '600', marginTop: 20, color: '#10b981'
  },
});
