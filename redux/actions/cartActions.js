export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const INCREASE_QUANTITY = 'INCREASE_QUANTITY';
export const DECREASE_QUANTITY = 'DECREASE_QUANTITY';
export const CLEAR_CART = 'CLEAR_CART';
export const SET_CART = 'SET_CART'; 

export const addToCart = (product, qty) => ({
  type: ADD_TO_CART,
  payload: { product, qty },
});

export const removeFromCart = (productId) => ({
  type: REMOVE_FROM_CART,
  payload: productId,
});

export const increaseQuantity = (productId) => ({
  type: INCREASE_QUANTITY,
  payload: productId,
});

export const decreaseQuantity = (productId) => ({
  type: DECREASE_QUANTITY,
  payload: productId,
});

export const clearCart = () => ({
  type: CLEAR_CART,
});

export const setCart = (cartItems) => ({
  type: SET_CART,
  payload: cartItems,
});

export const setCartFromStorage = (items) => ({
  type: 'SET_CART_FROM_STORAGE',
  payload: items,
});
