import React, { useState, useMemo } from 'react';
import { makeStyles, useTheme } from '@material-ui/core/styles';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  TextField,
  useMediaQuery,
} from '@material-ui/core';
import Modal from '../../Modal/Modal';
import { useDispatch, useSelector } from 'react-redux';
import allActions from '../../../store/actions';
import YouTubeIcon from '@material-ui/icons/YouTube';
import { api_url } from '../../../config';
// import SkipPreviousIcon from '@material-ui/icons/SkipPrevious';
// import PlayArrowIcon from '@material-ui/icons/PlayArrow';
// import SkipNextIcon from '@material-ui/icons/SkipNext';
// import RemoveCircleIcon from '@material-ui/icons/RemoveCircle';
// import AddIcon from '@material-ui/icons/Add';
// import RemoveIcon from '@material-ui/icons/Remove';

const useStyles = makeStyles(() => ({
  root: {
    display: 'flex',
    background: '#fff39b',
    height: 160,
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    flex: '1 0 auto',
  },
  cover: {
    width: 121,
    height: 160,
    cursor: 'pointer',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    // paddingLeft: theme.spacing(1),
    // paddingBottom: theme.spacing(1),
  },
  playIcon: {
    height: 38,
    width: 38,
  },
  price: {
    fontWeight: 'bolder',
  },
}));
// const peicesText = (p) => (p === 1 ? `(${p} pc)` : `(${p} pcs)`);

export default function SmallProduct({
  code,
  image,
  packingType,
  price,
  category,
  discountedPrice,
  productMasterId,
  productName,
  categoryName,
  videoUrl,
  isDiscount,
  isOutOfStock
}) {
  const classes = useStyles();
  const theme = useTheme();
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const { cart } = useSelector((state) => state.cart);

  const handleChange = (e) => {
    if (e.target.value !== '' && parseInt(e.target.value, 10) > 0) {
      if (parseInt(e.target.value, 10) < 1000)
        dispatch(
          allActions.cartActions.addToCart(
            code,
            productName,
            price.toFixed(2),
            productMasterId,
            categoryName,
            image,
            parseInt(e.target.value, 10),
            discountedPrice.toFixed(2)
          )
        );
    } else {
      dispatch(
        allActions.cartActions.addToCart(
          code,
          productName,
          price.toFixed(2),
          productMasterId,
          categoryName,
          image,
          '',
          discountedPrice.toFixed(2)
        )
      );
    }
  };
  const matches = useMediaQuery(theme.breakpoints.up('sm'));

  const memorizedComp = useMemo(() => {
    return (
      <CardContent className={classes.content}>
        <Grid container>
          <Grid item xs={12}>
            <Typography
              variant='p'
              style={{
                fontWeight: 'bold',
                fontSize: matches ? '17px' : '14px',
                whiteSpace: 'inherit',
              }}
              noWrap={true}
            >
              {productName}
            </Typography>
          </Grid>
          <Grid
            container
            direction='row'
            justifyContent='space-between'
            alignItems='center'
          >
            <Grid item xs={6}>
              {isDiscount && (
                <Typography
                  gutterBottom
                  component='h5'
                  color='textPrimary'
                  style={{ textDecoration: 'line-through' }}
                >
                  ₹{price ? price.toFixed(2) : '-'}
                </Typography>
              )}
            </Grid>
            <Grid item xs={5}>
              {packingType ? (
                <Typography
                  variant='span'
                  style={{ color: 'red', fontWeight: 'bold' }}
                >
                  {packingType}
                </Typography>
              ) : (
                ''
              )}
            </Grid>
            <Grid item xs={1}>
              {videoUrl && (
                <YouTubeIcon
                  style={{ color: 'red', cursor: 'pointer' }}
                  onClick={() => {
                    window.open(videoUrl, '_blank');
                  }}
                />
              )}
            </Grid>
          </Grid>
          <Grid
            container
            direction='row'
            justifyContent='space-between'
            alignItems='center'
          >
            <Grid item xs={6}>
              <Typography
                gutterBottom
                variant='subtitle1'
                className={classes.price}
              >
                ₹{discountedPrice ? discountedPrice.toFixed(2) : '-'}
              </Typography>
            </Grid>
          {!isOutOfStock &&  <Grid item xs={6}>
              <TextField
                variant='outlined'
                type='number'
                style={{ width: 80, padding: 5, background: '#ffff' }}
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
            }
          </Grid>
        </Grid>
      </CardContent>
    );
  }, [cart.find((a) => a.code === code)?.qty || '', matches]);

  return (
    <Card className={classes.root}>
      <CardMedia
        className={classes.cover}
        image={`${api_url}/image/gallery/${image}`}
        title={productName}
        onClick={() => setShowModal(!showModal)}
        onError={process.env.PUBLIC_URL + `/Imgs/Default.jpg`}
        component='img'
      />
      <div className={classes.details}>{memorizedComp}</div>
      {showModal && (
        <Modal showModal={showModal} setShowModal={setShowModal} img={image} />
      )}
    </Card>
  );
}
