import React, { useState } from 'react';
import Button from '@material-ui/core/Button';
import { DialogTitle, DialogContent, DialogActions, Dialog, Divider, TextField, InputAdornment } from '@material-ui/core';
import { api_url } from '../../../config'
const axios = require('axios').default;


export default function AlertDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('')
  const [errorFalg, setErrorFalg] = useState(false)

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setName('');
    setPhone('');
    setOpen(false);
  };

  const handleDownload = () => {
    if (phone.length === 10) {
      setErrorFalg(false)
      window.open(`${api_url}/pricelist?name=${name}&phone=${phone}`, "_blank");
      handleClose()

    } else {
      setErrorFalg(true)
    }

  }

  return (
    <div>
      <img alt='pricelist button' src={process.env.PUBLIC_URL + `/Imgs/price_list_button.gif`} onClick={handleClickOpen} style={{ width: '250px', cursor: 'pointer' }} />
      {
        open &&
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth='sm'
        >
          <DialogTitle style={{ background: '#fbca1e' }}>
            {"Price List"}
          </DialogTitle>
          <Divider />
          <DialogContent style={{ background: '#ffffcc' }}>
            <TextField variant="outlined" label={<label style={{ color: 'black' }} >Name</label>} fullWidth value={name} onChange={(e) => {
              setName(e.target.value)
            }} />
            <TextField style={{ marginTop: '10px' }} fullWidth variant="outlined" required
              error={errorFalg && phone.length < 10}
              label={<label style={{ color: 'black' }} >Mobile Number</label>}
              InputProps={{
                startAdornment: <InputAdornment position="start">+91</InputAdornment>,
              }} value={phone} onChange={(e) => {
                const onlyNums = e.target.value.replace(/[^0-9]/g, '');
                if (onlyNums.length <= 10) {
                  setPhone(onlyNums)
                }
              }}
              helperText={errorFalg && phone.length < 10 && 'Please enter 10 digit phone number'} />
          </DialogContent>
          <DialogActions style={{ background: '#ffffcc' }}>
            <Button onClick={handleDownload} style={{ background: '#46074e', color: '#ffff' }}>
              Download
            </Button>
          </DialogActions>
        </Dialog>}
    </div>
  );
}
