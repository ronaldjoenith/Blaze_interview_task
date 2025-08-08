import React, { useEffect, useState } from 'react';
import {View, Text, FlatList, TouchableOpacity, Image, StyleSheet, StatusBar, ActivityIndicator,} from 'react-native';
import axios from 'axios';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { Alert } from 'react-native';

export default function ProductScreen({ navigation }) {
  const [allItems, setAllItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const cartItems = useSelector((state) => state.cart.cartItems);

  useEffect(() => {
    fetchProducts();
  }, []);

 const fetchProducts = async () => {
  try {
    const res = await axios.get('https://fakestoreapi.com/products');
    setAllItems(res.data);
    setIsLoading(false);
  } catch (err) {
    Alert.alert('Something went wrong', 'Please try again later.');
    console.log('Error fetching products:', err);
  }
};

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchProducts();
    setIsRefreshing(false);
  };

  return (
    <View style={styles.mainWrap}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <LinearGradient
        colors={['#3b82f6', '#2563eb']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <SafeAreaView>
          <View style={styles.topBar}>
            <Text style={styles.screenTitle}>Explore Products</Text>
            <TouchableOpacity onPress={() => navigation.navigate('CartScreen')} style={styles.cartIconWrap}>
              <Icon name="cart-outline" size={26} color="#fff" />
              <View style={styles.cartCountWrap}>
                <Text style={styles.cartCountText}>{cartItems.length}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {isLoading ? (
        <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: '15%' }} />
      ) : (
        <FlatList
          data={allItems}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate('ProductDetails', { product: item })}
              style={styles.eachItem}
            >
              <Image
                source={{ uri: item.image }}
                style={{ width: '60%', height: 100, resizeMode: 'contain' }}
              />
              <Text
                numberOfLines={1}
                style={{
                  fontSize: 14,
                  fontWeight: '500',
                  marginVertical: '3%',
                  textAlign: 'center',
                }}
              >
                {item.title}
              </Text>
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#2563eb' }}>
                ₹{item.price}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: '2%' }}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrap: {
    flex: 1,
  },
  topBar: {
    paddingHorizontal: '4%',
    paddingTop: '2%',
    paddingBottom: '2%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  screenTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cartIconWrap: {
    position: 'relative',
  },
  cartCountWrap: {
    position: 'absolute',
    right: -10,
    top: -6,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  cartCountText: {
    color: 'white',
    fontSize: 12,
  },
  eachItem: {
    backgroundColor: 'white',
    flex: 1,
    margin: '2%',
    padding: '4%',
    borderRadius: 10,
    elevation: 3,
    alignItems: 'center',
  },
});
