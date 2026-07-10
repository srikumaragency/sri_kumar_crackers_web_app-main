import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  Typography, Button
} from '@material-ui/core';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import allActions from '../../../store/actions';
import Modal from '../../Modal/Modal';
import useStyles from './styles';
import AddIcon from '@material-ui/icons/Add';
import RemoveIcon from '@material-ui/icons/Remove';
import { api_url } from '../../../config';


const selectCart = (state) => state.cart.cart;

const Product = ({ code
  , image, packingType, price
  , category, discountedPrice, productMasterId, productName, categoryName }) => {
  const [showModal, setShowModal] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const classes = useStyles();
  const dispatch = useDispatch();
  const [qut, setQut] = useState(0);
  const cart = useSelector(selectCart);

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  useEffect(() => {
    setQut(cart.find(c => { return c.code === code })?.qty || 0)
  }, [cart])

  return (
    <Card key={code} className={classes.root}>
      <CardMedia
        className={classes.media}
        classes={{
          root: classes.media,
        }}
        image={`${api_url}/image/gallery/${image}`}
        title={productName}
        onClick={() => setShowModal(!showModal)}
        onError={process.env.PUBLIC_URL + `/Imgs/Default.jpg`}
        component="img"

      />
      {/* Default.jpg */}
      <CardContent className={classes.cardContent}>
        <Grid container align="center" spacing={1}>
          <Grid item xs={12}>
            <Typography variant="h6" component="h2" style={{ fontWeight: 'bold' }}>
              {productName}
            </Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography
              gutterBottom
              variant="h6"
              component="h3"
              // align="right"
              className={classes.price}
            // title={price ? price.toFixed(2) : '-'}
            >
              {/* ₹{price ? price.toFixed(2) : '-'} */}
              Price :

            </Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography
              gutterBottom
              variant="overline"
              component="p"
              // align="left"
              color="textPrimary"
              style={{ textDecoration: 'line-through' }}
            >
              ₹{price ? price.toFixed(2) : '-'}
            </Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography
              gutterBottom
              variant="h6"
              component="h3"
              // align="right"
              className={classes.price}
            // title={price ? price.toFixed(2) : '-'}
            >
              ₹{discountedPrice ? discountedPrice.toFixed(2) : '-'}
            </Typography>
          </Grid>
        </Grid>
        <Divider />
      </CardContent>
      <CardActions disableSpacing className={classes.cardActions}>
        <Typography variant="h6">Quantity:</Typography>
        <div className={classes.rightBtns}>
          <Button
            type="button"
            onClick={() => dispatch(allActions.cartActions.decrease(code))}
            variant="outlined"
            disabled={qut < 1}
            className={classes.btnDel}
            classes={{ root: classes.btnRoot }}
            aria-label="remove one item from cart"
            component="span"
          >
            <RemoveIcon />
          </Button>

          <Typography variant="h6" component="p">
            <strong>{qut}</strong>
          </Typography>
          <Button
            type="button"
            variant="outlined"
            onClick={() => qut === 0 ? dispatch(allActions.cartActions.addToCart(code, productName, price.toFixed(2), productMasterId, categoryName, image, qut, discountedPrice.toFixed(2))) : dispatch(allActions.cartActions.increase(code))}
            className={classes.btnAdd}
            classes={{ root: classes.btnRoot }}
            aria-label="add one more item to cart"
          >
            <AddIcon />
          </Button>
        </div>

      </CardActions>
      {showModal && (
        <Modal showModal={showModal} setShowModal={setShowModal} img={image} />
      )}
    </Card>
  );
};

export default Product;
