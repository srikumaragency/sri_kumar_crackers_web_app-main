import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  cardDetails: {
    width: '100%',
    margin: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
      width: '66%',
    },
  },
  btnContainer: {
    margin: theme.spacing(2, 0, 5.6),
  },
  total: {
    background: '#fed700',
    color: '#46074e',
    padding: '0.3em 0.5em',
    fontSize: '1.6rem',
  },
  formStyle:{
    // padding: '5px 0px',
    width :'100%'
  },
  btnAdd: {
    background: '#46074e',
    color: '#fafafa',
    '&:hover': {
      background: '#333e48',
    },
  },
  root: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: theme.palette.background.paper,
  },
}));
