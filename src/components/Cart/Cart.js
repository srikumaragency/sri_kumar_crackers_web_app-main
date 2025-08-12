import React, { useRef, useEffect } from 'react'
import { Container, Grid, Typography, Button } from '@material-ui/core';
import { useSelector } from 'react-redux';
import { CartItems, EmptyCart } from '../Cart';
import useStyles from './styles';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import { useHistory } from 'react-router-dom'

const amountText = (amount) => (amount === 1 ? 'Product' : 'Products');
const selectAmount = (state) => state.cart.amount;
const selectCart = (state) => state.cart.cart;

const Cart = () => {
  const cart = useSelector(selectCart);
  const amount = useSelector(selectAmount);
  const classes = useStyles();
  const history = useHistory();
  const topRef = useRef(null);


  useEffect(() => {
    window.scrollTo(0, topRef.current.focus)
  }, [])

  return (
    <Container className={classes.container} >
      <Grid
        container
        alignItems="center"
        justify="space-between"
        className={classes.titleContainer}
        spacing={3}
      >
        <Button variant="outlined" className={classes.backButtom} onClick={() => { history.push('/products') }}>
          <ArrowBackIosIcon />
        </Button>
        <Typography className={classes.title} variant="h4" ref={topRef}>
          My Cart&nbsp;
          <Typography
            variant="button"
            component="span"
            className={classes.itemAmount}
          >
            ({amount} {amountText(amount)})
          </Typography>
        </Typography>
        <p></p>
      </Grid>
      {cart.length ? <CartItems /> : <EmptyCart />}
    </Container>
  );
};

export default Cart;
