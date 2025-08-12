import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  container: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    background: '#ffffcc',
    minHeight: '93vh',
  },
  titleContainer: {
    background: '#46074e',
    color: '#ffff',
    borderRadius: '0.25em',
    margin: theme.spacing(1, 0, 1.2),
    boxShadow: theme.shadows[1],
  },
  title: {
    margin: theme.spacing(1, 0),
    fontSize: '2rem',
    [theme.breakpoints.only('xs')]: {
      textAlign: 'center',
      fontSize: '1.65rem',
    },
  },
  itemAmount: {
    color: '#fed700',
    fontSize: '1.5rem',
    textTransform : 'none',
    [theme.breakpoints.only('xs')]: {
      fontSize: '1.2rem',
    },
  },
  backButtom: {
    background: '#fed700',
    color: '#46074e',
    marginLeft: '1%',
    textTransform: 'none',
    fontWeight: 'bold' ,
    '&:hover': {
      background: '#ffff',
    },
  },
}));
