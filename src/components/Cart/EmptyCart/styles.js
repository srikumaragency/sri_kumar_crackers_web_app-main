import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  paper: {
    display: 'grid',
    placeItems: 'center',
    // height: 176,
    width: 500,
    // margin: theme.spacing(15),
    background :'ffffcc',
    padding: theme.spacing(3),
    whiteSpace: 'nowrap',
    [theme.breakpoints.only('xs')]: {
      width: '94vw',
    },
  },

  btnAdd: {
    background: '#46074e',
    color: '#fafafa',
    '&:hover': {
      background: '#333e48',
    },
  },

}));
