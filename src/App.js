import CssBaseline from '@material-ui/core/CssBaseline';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { Navbar, Footer, Products } from './components';
import allActions from './store/actions';
import { Error, ShoppingCart, ComingSoon } from './views';
import { Fab } from '@material-ui/core';

import useStyles from './styles';
// import { useLocation } from 'react-router-dom';
// import Banner from './components/Products/Slider/Slider'

// const selectAlert = (state) => state.cart.alert;
const selectCart = (state) => state.cart.cart;
const selectPackagingPrice = (state) => state.cart.packagingPrice;

const App = () => {
  const classes = useStyles();

  const cart = useSelector(selectCart);
  const packagingPrice = useSelector(selectPackagingPrice);
  // const alert = useSelector(selectAlert);
  const dispatch = useDispatch();
  // const [showIcon, setShowIcon] = useState(false);
  // const {pathname} = useLocation()

  useEffect(
    () => dispatch(allActions.productsActions.fetchProducts()),
    [dispatch]
  );

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    dispatch(allActions.cartActions.getTotals());
  }, [packagingPrice,cart, dispatch]);

  // useEffect(() => {
  //   setShowIcon(window.location.pathname !== '/products');
  // }, [window.location.pathname]);

  return (
    <Router>
      <CssBaseline />
      <Navbar />
      {/* <Banner/> */}
      {/* {alert.show && <Alert />} */}
      <Switch>
        <Route exact path='/' component={ComingSoon} />
        <Route exact path='/products' component={Products} />
        <Route exact path='/cart' component={ShoppingCart} />
        {/* <Route exact path="/checkout" component={Checkout} /> */}
        <Route path='*' component={Error} />
      </Switch>

      <div
        role='presentation'
        className={classes.location}
        onClick={() => {
          window.open('https://maps.app.goo.gl/vDdnKfquNJg1YdQ89', '_blank');
        }}
      >
        <Fab size='small'>
          <img
            style={{ width: '100%' }}
            src={process.env.PUBLIC_URL + `/Imgs/map_icon.png`}
          />
        </Fab>
      </div>
      <div
        role='presentation'
        className={classes.whatsapp}
        onClick={() => {
          window.open('https://wa.me/+919094333004', '_blank');
        }}
      >
        <Fab size='small'>
          <img
            style={{ width: '100%' }}
            src={process.env.PUBLIC_URL + `/Imgs/realwhatsapp.png`}
          />
        </Fab>
      </div>
      <Footer />
    </Router>
  );
};

export default App;
