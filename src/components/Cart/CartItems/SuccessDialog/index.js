import * as React from 'react';
import {
  DialogContent,
  Dialog,
  Button,
  DialogActions,
  Typography,
} from '@material-ui/core';

export default function SucessDialog({
  open,
  handleClose,
  estimateId,
  name,
  deliveryDate,
}) {
  return (
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
      >
        <DialogContent style={{ background: '#46074e', textAlign: 'center' }}>
          <img
            alt='order_done'
            style={{ width: '200px' }}
            src={process.env.PUBLIC_URL + `/Imgs/ORDER_DONE.gif`}
          />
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
            Your order "{estimateId}" has been received. Please download this
            estimate and send it to us via whatsAPP for confirmation. Your
            parcel is likely to be delivered by {deliveryDate}, subject to
            change based on your payment and transport service. You can use your
            LLR copy to track your parcel. We will provide you with the LLR
            parcel copy the next day of your payment at 03:00 pm.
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
            Download Estimate
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
