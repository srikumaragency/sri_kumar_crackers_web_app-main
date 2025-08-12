import {
  DISPLAY_ITEMS,
  ERROR,
  LOADING,
  SEARCH_VALUE,
} from '../constants/actionTypes';
import {api_url} from '../../config'
const axios = require('axios').default;


// const url = 'https://www.srikumarcrackers.com/api';

const setSearchValue = (searchValue) => ({
  type: SEARCH_VALUE,
  payload: searchValue,
});

const fetchProducts = () => async (dispatch, getState) => {
  dispatch({ type: LOADING });
  try {
    axios.get(`${api_url}/product`)
      .then(async function (response) {
        dispatch({ type: DISPLAY_ITEMS, payload: response.data        });
      })
      .catch(function (error) {
        // handle error
        dispatch({ type: ERROR, payload: error });

      })
    // const response = await fetch(url);
    // const data = await response.json();
    // dispatch({ type: DISPLAY_ITEMS, payload: data });
  } catch (error) {
    dispatch({ type: ERROR, payload: error });
  }
};

const productsActions = { fetchProducts, setSearchValue };

export default productsActions;
