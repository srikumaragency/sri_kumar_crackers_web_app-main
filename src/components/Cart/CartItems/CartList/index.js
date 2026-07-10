import React, { useMemo } from 'react';
import {
  ListItem,
  ListItemText,
  ListItemAvatar,
  TextField,
  Grid,
} from '@material-ui/core';
import allActions from '../../../../store/actions';
import { useDispatch, useSelector } from 'react-redux';
import HighlightOffIcon from '@material-ui/icons/HighlightOff';
import { api_url } from '../../../../config';

export default function FolderList({
  code,
  image,
  title,
  price,
  qty,
  discountedPrice,
}) {
  const amount = `₹  ${discountedPrice}`;
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);

  const handleChange = (e) => {
    if (e.target.value === '') {
      dispatch(allActions.cartActions.zeroProduct(code));
    } else if (
      e.target.value !== '' &&
      parseInt(e.target.value, 10) < 1000 &&
      parseInt(e.target.value, 10) > 0
    ) {
      dispatch(
        allActions.cartActions.addToCart(
          code,
          title,
          price,
          '',
          '',
          image,
          e.target.value,
          discountedPrice
        )
      );
    }
  };

  // const p = cart.find(a => a.code === code)?.qty || ''

  const memorizedComp = useMemo(() => {
    return (
      <Grid container alignItems='center'>
        <Grid item xs={3}>
          <ListItemAvatar>
            <img
              alt={title}
              src={`${api_url}/image/gallery/${image}`}
              style={{ width: '60px' }}
            />
          </ListItemAvatar>
        </Grid>
        <Grid item xs={5}>
          <ListItemText primary={title} secondary={amount} />
        </Grid>
        <Grid item xs={3}>
          <TextField
            variant='outlined'
            type='number'
            style={{ width: 80, padding: 5 }}
            label={'Qty'}
            onChange={handleChange}
            value={cart.find((a) => a.code === code)?.qty || ''}
            onKeyPress={(event) => {
              var regex = new RegExp('^[0-9]+$');
              var key = String.fromCharCode(
                !event.charCode ? event.which : event.charCode
              );
              if (!regex.test(key)) {
                event.preventDefault();
                return false;
              }
            }}
          ></TextField>
        </Grid>
        <Grid item xs={1}>
          <HighlightOffIcon
            style={{ color: '#46074e', cursor: 'pointer' }}
            onClick={() => dispatch(allActions.cartActions.removeItem(code))}
          />
        </Grid>
      </Grid>
    );
  });

  return <ListItem>{memorizedComp}</ListItem>;
}

