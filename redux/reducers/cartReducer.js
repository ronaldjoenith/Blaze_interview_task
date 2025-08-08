const initialState = {
  cartItems: [],
};

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      const { product, qty } = action.payload;
      const existItem = state.cartItems.find(i => i.id === product.id);

      if (existItem) {
        return {
          ...state,
          cartItems: state.cartItems.map(i =>
            i.id === existItem.id
              ? { ...i, quantity: i.quantity + qty }
              : i
          ),
        };
      } else {
        return {
          ...state,
          cartItems: [
            ...state.cartItems,
            { ...product, quantity: qty },
          ],
        };
      }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter(i => i.id !== action.payload),
      };

    case 'SET_CART_FROM_STORAGE':
      return {
        ...state,
        cartItems: action.payload,
      };

    case 'CLEAR_CART':
      return {
        ...state,
        cartItems: [],
      };

    default:
      return state;
  }
}
