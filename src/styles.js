import { makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  whatsapp: {
    position: 'fixed',
    bottom: theme.spacing(2.5),
    right: theme.spacing(2),
  },
  location: {
    position: 'fixed',
    bottom: theme.spacing(8),
    right: theme.spacing(2),
  },
}));
