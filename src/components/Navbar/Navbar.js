import {
  AppBar,
  Badge,
  IconButton,
  Toolbar,
  Typography, Grid, Divider
} from '@material-ui/core';
import { ShoppingCart } from '@material-ui/icons';
import { useSelector } from 'react-redux';
import { Link, NavLink, useHistory, useLocation } from 'react-router-dom';
import { CustomTooltip } from '../../components';
import useStyles from './styles';
import PhoneIcon from '@material-ui/icons/Phone';


const Navbar = () => {
  const amount = useSelector((state) => state.cart.amount);
  const { totalPrice, actualPrice, packagingPrice } = useSelector((state) => state.cart);

  const { pathname } = useLocation();
  const history = useHistory();
  const classes = useStyles();

  const discount = actualPrice > 0 ? actualPrice - (totalPrice -packagingPrice) : 0;

  // timer
  return (
    <AppBar position="sticky" className={classes.appBar} color="inherit">
      <Toolbar className={classes.toolbar}>
        <Grid item xs={2}>
          <img style={{ width: '70px', height: '50px', cursor: 'pointer' }} onClick={() => {
            history.push('/')
          }}
            src={process.env.PUBLIC_URL + `/Imgs/android-chrome-512x512.png`}
          />
        </Grid>
        <Grid item xs={10}
          container
          direction="row"
          justifyContent="flex-end"
          alignItems="flex-end" style={{ display: 'flex', justifyContent: 'flex-end' }}>
          {
            pathname === '/products' ? <>
              <CustomTooltip title="Show my cart">
                <Typography
                  component={Link}
                  to="/cart"
                  variant="h5"
                  className={classes.title}
                  color="inherit"
                >
                  Complete Order
                </Typography>
              </CustomTooltip>
              {/* <Typography variant='p' style={{ margin: 5, color: '#ffff' }}>|</Typography> */}
              {/* <Typography
                variant="h7"
                className={classes.titleCall}
                color="inherit"
              >
                Any queries?&nbsp;&nbsp;{<PhoneIcon style={{ height: '15px' }} />} 9094333004
              </Typography> */}
              <Divider orientation="vertical" style={{ margin: 5, color: '#ffff' }} />
            </> : pathname === '/' ?
              <CustomTooltip title="Show product list">
                <Typography
                  component={Link}
                  to="/products"
                  variant="h5"
                  className={classes.title}
                  color="inherit"
                >
                  Shop Now
                </Typography>
              </CustomTooltip>
              : <Typography
                variant="h7"
                className={classes.titleCall}
                color="inherit"
              >
                Any queries?&nbsp;&nbsp;{<PhoneIcon style={{ height: '15px' }} />} 9094333004 &nbsp;
              </Typography>
          }

          <div className={classes.button}>
            <CustomTooltip title="Show cart items">
              <IconButton
                component={NavLink}
                to={amount === 0 ? "/products" : "/cart"}
                aria-label="Show cart items"
                color="inherit"
                activeStyle={{
                  background: 'rgba(227, 212, 152, 0.6)',
                }}
              >
                <Badge badgeContent={amount} className={classes.cartStyle} showZero color='secondary'>
                  <ShoppingCart />
                </Badge>
              </IconButton>
            </CustomTooltip>
          </div>
        </Grid>

        {/* <Grid item xs={12}>
          <Grid container spacing={3} style={{ textAlign: 'center' }}>
            <Grid item xs={12}>
              <Typography variant='p' className={classes.priceStyle}>Items : {amount}  |  Discount : {discount.toFixed(2)} | Total : ₹ {totalPrice.toFixed(2)}</Typography>
            </Grid>
          </Grid>
        </Grid> */}

      </Toolbar>
      {
        pathname === '/products' && <Toolbar >

          <Grid container item xs={12}
            direction="row"
            justifyContent="center"
            alignItems="center">
            <table style={{
              margin: '0 auto',
              textAlign: 'center'
            }}>
              <tr>
                <td className={classes.tdStyle}> <Typography variant='p' className={classes.priceStyle}>
                  Products
                </Typography></td>
                <td className={classes.tdStyle}>
                  <Typography variant='p' className={classes.priceStyle}>
                    Discount
                  </Typography>
                </td>

                <td className={classes.tdStyle}>
                  <Typography variant='p' className={classes.priceStyle}>
                    Total
                  </Typography>
                </td>
              </tr>
              <tr>
                <td className={classes.tdStyle}>
                  <Typography variant='p' className={classes.priceStyle}>
                    {amount}
                  </Typography>
                </td>

                <td className={classes.tdStyle}>
                  <Typography variant='p' className={classes.priceStyle}>
                    ₹ {discount.toFixed(2)}
                  </Typography>
                </td>

                <td className={classes.tdStyle}>
                  <Typography variant='p' className={classes.priceStyle}>
                    ₹ {totalPrice.toFixed(2)}
                  </Typography>
                </td>
              </tr>
            </table>
          </Grid>
          {/* <Grid item direction='column' xs={4}>
              <Grid item xs={12}>
                <Typography variant='p' className={classes.priceStyle}>
                  Items
                </Typography>
                <Typography variant='p' className={classes.priceStyle}>
                  {amount}
                </Typography>
              </Grid>
            </Grid>

            <Grid item direction='column' xs={4}>
              <Typography variant='p' className={classes.priceStyle}>
                Discount
              </Typography>
              <Typography variant='p' className={classes.priceStyle}>
                {discount.toFixed(2)}
              </Typography>
            </Grid>

            <Grid item direction='column' xs={4}>
              <Typography variant='p' className={classes.priceStyle}>
                Total
              </Typography>
              <Typography variant='p' className={classes.priceStyle}>
                ₹ {totalPrice.toFixed(2)}
              </Typography>
            </Grid> */}


        </Toolbar>
      }

    </AppBar>
  );
};

export default Navbar;
