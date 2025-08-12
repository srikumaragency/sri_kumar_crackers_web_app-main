import * as React from 'react';
import {
  DialogContent,
  Dialog,
  Button,
  DialogActions,
  Typography,
} from '@material-ui/core';

export default function ErrorDialog({ open, handleClose, name }) {
  return (
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
      >
        <DialogContent style={{ background: '#46074e', textAlign: 'center' }}>
          <Typography
            style={{ color: '#ffff', fontWeight: 'bold' }}
            variant='h6'
          >
            Dear {name},
          </Typography>
          <Typography
            style={{ color: '#ffff', fontWeight: 'bold' }}
            variant='h6'
          >
            Sorry for inconvenience, We have some issue with this cart, please
            add your products again and proceed.
          </Typography>
        </DialogContent>
        <DialogActions style={{ background: '#46074e' }}>
          <Button
            onClick={handleClose}
            style={{
              background: '#fed700',
              color: '#46074e',
              width: '100%',
              textTransform: 'none',
              fontWeight: 'bold',
            }}
          >
            Continue Shopping
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
