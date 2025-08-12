import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Divider,
  Typography, Grid
} from '@material-ui/core';
import AddIcon from '@material-ui/icons/Add';
import DeleteIcon from '@material-ui/icons/Delete';
import RemoveIcon from '@material-ui/icons/Remove';
import { memo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { CustomTooltip, Modal } from '../../..';
import allActions from '../../../../store/actions';
import useStyles from './styles';
import { api_url } from '../../../../config'

const CartItem = memo(({ code, image, title, price, qty, discountedPrice }) => {
  const [showModal, setShowModal] = useState(false);
  const classes = useStyles();
  const dispatch = useDispatch();

  const totalPrice = (qty * discountedPrice).toFixed(2);
  const actualPrice = (qty * price).toFixed(2);


  return (
    <Card raised style={{ background: '#fcfcca' }}>
      <CardMedia
        image={`${api_url}/image/gallery/${image}`}
        alt={title}
        className={classes.media}
        classes={{
          root: classes.media,
        }}
        onClick={() => setShowModal(true)}
      />
      <CardContent className={classes.title}>
        <Typography variant="h6" align="center">
          {title}
        </Typography>
      </CardContent>
      <CardContent className={classes.priceContainer}>
        <Grid container align="center" spacing={1}>
          <Grid item xs={4}>
            <Typography variant="h6">Total price:</Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography
              gutterBottom
              variant="overline"
              component="p"
              color="textPrimary"
              style={{ textDecoration: 'line-through', fontWeight :'bold' }}
            >
              ₹ {actualPrice}
            </Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography
              className={classes.priceNumber}
              variant="h6"
              title={totalPrice}
            >
              ₹ {totalPrice}
            </Typography>
          </Grid>
        </Grid>



      </CardContent>
      <CardActions className={classes.cardActions}>
        <Typography variant="h6">Quantity:</Typography>
        <div className={classes.rightBtns}>
          <CustomTooltip title="Remove one item from cart">
            <Button
              type="button"
              onClick={() => dispatch(allActions.cartActions.decrease(code))}
              variant="outlined"
              disabled={qty <= 1}
              className={classes.btnDel}
              classes={{ root: classes.btnRoot }}
              aria-label="remove one item from cart"
              component="span"
            >
              <RemoveIcon />
            </Button>
          </CustomTooltip>
          <Typography variant="h6" component="p">
            <strong>{qty}</strong>
          </Typography>
          <CustomTooltip title="Add one additional item to cart">
            <Button
              type="button"
              variant="outlined"
              onClick={() => dispatch(allActions.cartActions.increase(code))}
              className={classes.btnAdd}
              classes={{ root: classes.btnRoot }}
              aria-label="add one more item to cart"
            >
              <AddIcon />
            </Button>
          </CustomTooltip>
        </div>
      </CardActions>
      <Divider variant="fullWidth" />
      <Button
        variant="contained"
        type="button"
        className={classes.btnDel}
        classes={{ root: classes.btnRoot }}
        onClick={() => dispatch(allActions.cartActions.removeItem(code))}
        startIcon={<DeleteIcon />}
        aria-label="remove item from cart"
        size="large"
        fullWidth
      >
        Remove
      </Button>
      {showModal && (
        <Modal showModal={showModal} setShowModal={setShowModal} img={image} />
      )}
    </Card>
  );
});

export default CartItem;
