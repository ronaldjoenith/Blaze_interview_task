import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  StatusBar,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addToCart } from '../redux/actions/cartActions';

export default function ProductDetailsScreen() {
  const route = useRoute();
  const { product } = route.params;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.cartItems);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // 🔁 Sync cart to storage
  useEffect(() => {
    AsyncStorage.setItem('cart', JSON.stringify(cartItems)).catch(err =>
      console.log('Error saving cart:', err)
    );
  }, [cartItems]);

  const goBack = () => navigation.goBack();

  const handleAddToCart = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start(() => {
      dispatch(addToCart(product, 1));
      navigation.navigate('CartScreen');
    });
  };

  return (
    <LinearGradient colors={['#93c5fd', '#ffffff']} style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={goBack} style={styles.backBtn}>
          <Icon name="arrow-back" size={22} color="#1e40af" />
        </TouchableOpacity>

        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.card}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.rating}>
            ⭐ {product.rating?.rate || 0} / 5 ({product.rating?.count || 0} ratings)
          </Text>
          <Text style={styles.desc}>{product.description}</Text>
          <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>

          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity onPress={handleAddToCart} style={styles.cartBtn}>
              <Text style={styles.cartBtnText}>Add to Cart</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: {
    flex: 1,
    paddingHorizontal: '4%',
    paddingTop: StatusBar.currentHeight + 10 || 50,
  },
  backBtn: {
    backgroundColor: '#e0e7ff',
    padding: '3%',
    borderRadius: 50,
    alignSelf: 'flex-start',
    marginBottom: '4%',
    elevation: 5,
  },
  image: {
    width: '100%',
    height: '35%',
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: '5%',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: '5%',
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: '2%',
  },
  rating: {
    fontSize: 15,
    color: '#f59e0b',
    marginBottom: '2%',
  },
  desc: {
    fontSize: 15,
    color: '#475569',
    marginBottom: '3%',
    textAlign: 'justify',
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: '#059669',
    marginBottom: '6%',
  },
  cartBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: '4%',
    borderRadius: 10,
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
