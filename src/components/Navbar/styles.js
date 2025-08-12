import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  appBar: {
    boxShadow: 'none',
    borderBottom: '1px solid rgba(0, 0, 0, 0.15)',
    background: '#46074e'
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    whiteSpace: 'nowrap',
    [theme.breakpoints.up('xl')]: {
      justifyContent: 'space-around',
    },
  },
  title: {
    border: '2px solid !important',
    padding: '5px !important',
    borderRadius: '15px !important',
    alignItems: 'center',
    display: 'flex',
    color: '#fcde20',
    textDecoration: 'none',
    [theme.breakpoints.only('xs')]: {
      fontSize: '1.4rem',
    },
  },
  titleCall: {
    // border: '2px solid !important',
    // padding: '5px !important',
    // borderRadius: '15px !important',
    alignItems: 'center',
    display: 'flex',
    color: '#fcde20',
    textDecoration: 'none',
    marginBottom: 15
    // [theme.breakpoints.only('xs')]: {
    //   fontSize: '1.4rem',
    // },
  },
  cartStyle: {
    color: '#fcde20'
  },

  priceStyle: {
    color: '#fcde20',
    fontWeight: 'bold',
    fontSize: 13
  },

  tdStyle: {
    padding: '0px 15px'
  }
}));
