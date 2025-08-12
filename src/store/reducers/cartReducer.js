import {
  ADD_TO_CART,
  CLEAR_ALERT,
  CLEAR_CART,
  DECREASE,
  GET_TOTALS,
  INCREASE,
  REMOVE_ITEM,
  ZERO_TO_PRODUCT,
  ADD_PACKAGING_PRICE
} from '../constants/actionTypes';

const showAlert = (show = false, type = '', msg = '') => ({ show, type, msg });

const getLocalStorage = () =>
  localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [];

const initialCartState = {
  cart: getLocalStorage(),
  totalPrice: 0,
  actualPrice: 0,
  amount: 0,
  alert: { show: false, type: '', msg: '' },
  packagingPrice:0
};

const cartReducer = (state = initialCartState, { type, payload }) => {
  switch (type) {
    case GET_TOTALS: {
      let { totalPrice, amount, actualPrice } = state.cart.reduce(
        (cartTotal, cartItem) => {
          const { price, qty, discountedPrice } = cartItem;
          const itemTotal = price * qty;
          cartTotal.actualPrice += itemTotal;
          const discountedPriceItemTotal = discountedPrice * qty;
          cartTotal.totalPrice += discountedPriceItemTotal;
          cartTotal.amount += qty > 0 ? 1 : 0;
          return cartTotal;
        },
        {
          totalPrice: 0,
          amount: 0,
          actualPrice: 0,
        }
      );
      totalPrice = parseFloat(totalPrice.toFixed(2)) + parseFloat(state.packagingPrice.toFixed(2));
      return { ...state, amount, actualPrice, totalPrice };
    }
    case ADD_TO_CART:
      const productId = payload.code;
      if (payload.qty == 0) {
        const updatedCart = state.cart.filter((c) => c.code !== productId);
        return {
          ...state,
          cart: [...updatedCart],
        };
      } else {
        const existingCartItemIndex = state.cart.findIndex(
          (product) => product.code === productId
        );
        if (existingCartItemIndex > -1) {
          state.cart[existingCartItemIndex]["qty"] = payload.qty;
          return {
            ...state,
            cart: [...state.cart],
          };
        } else {
          return {
            ...state,
            cart: [...state.cart, { ...payload, qty: payload.qty }],
          };
        }
      }
    // if (existingCartItem) {
    //   const cart = state.cart.map((product) =>
    //     product.code === productId
    //       ? { ...product, qty: product.qty + 1 }
    //       : product
    //   );

    //   return {
    //     ...state,
    //     cart,
    //     // alert: showAlert(true, 'success', 'Added to Cart'),
    //   };
    // }

    // return {
    //   ...state,
    //   cart: [...state.cart, { ...payload, qty: 1 }],
    //   alert: showAlert(true, 'success', 'Added to Cart'),
    // };
    case ZERO_TO_PRODUCT:

      const pId = payload.code;

      const existingCartItemIndex = state.cart.findIndex(
        (product) => product.code === pId
      );
      if (existingCartItemIndex > -1) {
        state.cart[existingCartItemIndex]['qty'] = ''
        return {
          ...state,
          cart: [...state.cart],
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...payload, qty: '' }],
        };
      }

    case INCREASE:
      const cart = state.cart.map((item) =>
        item.code === payload ? { ...item, qty: item.qty + 1 } : item
      );

      return { ...state, cart };
    case DECREASE:
      const newCart = state.cart.map((item) =>
        item.code === payload ? { ...item, qty: item.qty - 1 } : item
      );

      return { ...state, cart: newCart };
    case REMOVE_ITEM:
      const itemRemoved = state.cart.filter((item) => item.code !== payload);

      return {
        ...state,
        cart: itemRemoved,
        alert: showAlert(true, "error", "Removed item from Cart"),
      };
    case CLEAR_CART:
      return {
        ...state,
        cart: [],
        // alert: showAlert(true, 'error', 'Cart cleared'),
      };
    // alert
    case CLEAR_ALERT: {
      return { ...state, alert: showAlert() };
    }
    case ADD_PACKAGING_PRICE: {
      state.packagingPrice = payload;
      return { ...state};
    }
    default:
      return state;
  }
};

export default cartReducer;
