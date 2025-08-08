import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addToCart, removeFromCart } from '../redux/actions/cartActions';
import { useNavigation } from '@react-navigation/native';
import LottieView from 'lottie-react-native';

export default function CartScreen() {
  const cartItems = useSelector(state => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [total, setTotal] = useState(0);

  // 🔁 Calculate total
  useEffect(() => {
    const amount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(amount.toFixed(2));
  }, [cartItems]);

  // 🔁 Save to AsyncStorage
  useEffect(() => {
    AsyncStorage.setItem('cart', JSON.stringify(cartItems)).catch(err =>
      console.log('Error saving cart:', err)
    );
  }, [cartItems]);

  useEffect(() => {
  const loadCartFromStorage = async () => {
    try {
      const storedCart = await AsyncStorage.getItem('cart');
      const parsedCart = storedCart ? JSON.parse(storedCart) : [];
      if (cartItems.length === 0 && parsedCart.length > 0) {
        dispatch({
          type: 'SET_CART_FROM_STORAGE',
          payload: parsedCart,
        });
      }
    } catch (e) {
      console.log('Error loading cart from storage:', e);
    }
  };

  loadCartFromStorage();
}, []); 

  const increaseQty = item => dispatch(addToCart(item, 1));
  const decreaseQty = item =>
    item.quantity > 1
      ? dispatch(addToCart(item, -1))
      : dispatch(removeFromCart(item.id));
  const removeItem = id => {
    Alert.alert('Remove Item', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Remove', onPress: () => dispatch(removeFromCart(id)) },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>₹{item.price.toFixed(2)}</Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => decreaseQty(item)} style={styles.stepBtn}>
            <Text style={styles.stepText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => increaseQty(item)} style={styles.stepBtn}>
            <Text style={styles.stepText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={() => removeItem(item.id)}>
        <Icon name="trash-outline" size={20} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <LinearGradient colors={['#eff6ff', '#ffffff']} style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <View style={{ paddingTop: StatusBar.currentHeight + 20 || 60, paddingHorizontal: 20 }}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <LottieView
            source={require('../assets/empty.json')}
            autoPlay
            loop={false}
            style={{ width: 300, height: 300 }}
          />
          <Text style={styles.emptyText}>Oops! Your cart feels lonely 😢</Text>
          <Text style={styles.subText}>Start adding some cool products!</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ProductScreen')} style={styles.shopNowBtn}>
            <Text style={styles.shopNowBtnText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}
        />
      )}

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.totalText}>Total: ₹{total}</Text>
          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={() => navigation.navigate('SuccessScreen')}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1e293b', marginBottom: 16 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 4,
  },
  image: { width: 70, height: 70, resizeMode: 'contain', marginRight: 12, borderRadius: 8 },
  title: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6 },
  price: { fontSize: 14, color: '#059669', marginBottom: 8 },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  stepBtn: {
    width: 28,
    height: 28,
    backgroundColor: '#e0e7ff',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  stepText: { fontSize: 16, fontWeight: 'bold', color: '#1e3a8a' },
  qty: { marginHorizontal: 12, fontSize: 15, fontWeight: '500' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#f8fafc',
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: { fontSize: 18, fontWeight: '600', color: '#111827' },
  checkoutBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  emptyContainer: { marginTop: 100, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#64748b', marginTop: 10 },
  subText: { fontSize: 14, color: '#94a3b8', marginTop: 4 },
  shopNowBtn: {
    marginTop: 20,
    backgroundColor: '#3b82f6',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  shopNowBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
