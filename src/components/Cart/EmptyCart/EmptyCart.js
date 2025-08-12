import { Button, Paper, Typography } from '@material-ui/core';
import NextWeekIcon from '@material-ui/icons/NextWeek';
import { Link } from 'react-router-dom';
import useStyles from './styles';

const EmptyCart = () => {
  const classes = useStyles();

  return (
    <Paper elevation={2} className={classes.paper}>
      <img src={process.env.PUBLIC_URL + `/Imgs/shopping-cart.png`} alt='cart' style={{ width :'45%'}}/>
      <Typography variant="h6" component="p">
       Your cart is empty!
      </Typography>
      <Button
        component={Link}
        to="/products"
        size="large"
        type="button"
        variant="contained"
        color="primary"
        // startIcon={<NextWeekIcon />}
        aria-label="Go to products page"
        className={classes.btnAdd}
      >
        Shop now
      </Button>
    </Paper>
  );
};

export default EmptyCart;
