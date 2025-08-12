import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    maxWidth: '100%',
    background :'#ffffcc'
  },
  media: {
    height: 366,
    cursor: 'pointer',
    backgroundSize: 'contain',
  },
  cardContent: {
    paddingBottom: 0,
  },
  description: {
    marginTop: '0.5em',
  },
  cardActions: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    cursor: 'pointer',
  },

  btnDel: {
    background: '#47084e',
    color: '#fafafa !important',
    '&:hover': {
      background: '#333e48',
    },
  },
  btnAdd: {
    background: '#fed700',
    color: '#fafafa',
    '&:hover': {
      background: '#333e48',
    },
  },
  accordion: {
    padding: theme.spacing(1, 2),
  },
  rightBtns: {
    display: 'flex',
    // justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1.4),
    [theme.breakpoints.down('sm')]: {
      gap: theme.spacing(1),
    },
  },
  price :{
    fontWeight: 'bold'
  }
}));
