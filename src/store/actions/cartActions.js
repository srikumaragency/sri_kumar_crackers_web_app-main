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

const getTotals = () => ({ type: GET_TOTALS });

const addToCart = (code, title, price, productMasterId, categoryName, image, qty, discountedPrice) => ({
  type: ADD_TO_CART,
  payload: { code, title, price, productMasterId, categoryName, image, qty, discountedPrice },
});

const zeroProduct = (code, title, price, productMasterId, categoryName, image, qty, discountedPrice) => ({
  type: ZERO_TO_PRODUCT,
  payload: { code},
});

const increase = (code) => ({ type: INCREASE, payload: code });
const decrease = (code) => ({ type: DECREASE, payload: code });
const removeItem = (code) => ({ type: REMOVE_ITEM, payload: code });
const clearCart = () => ({ type: CLEAR_CART });
const clearAlert = () => ({ type: CLEAR_ALERT });
const addPackagingPrice = (packagingPrice) => ({ type: ADD_PACKAGING_PRICE,payload:packagingPrice });

const cartActions = {
  addToCart,
  increase,
  decrease,
  removeItem,
  clearAlert,
  clearCart,
  getTotals,
  zeroProduct,
  addPackagingPrice
};

export default cartActions;
