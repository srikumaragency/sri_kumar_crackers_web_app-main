import React, { useState, useEffect } from 'react';
import {
  Button,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  List,
  ListItem,
  Select,
  FormControl,
  InputLabel,
  MenuItem,
} from '@material-ui/core';
import NextWeekIcon from '@material-ui/icons/NextWeek';
import { useDispatch, useSelector } from 'react-redux';
import CartList from './CartList';
import useStyles from './styles';
import cartActions from '../../../store/actions/cartActions';
import { useHistory } from 'react-router-dom';
import SuccessDialog from './SuccessDialog';
import ErrorDialog from './ErrorDialog';
import { api_url } from '../../../config';
import { Divider } from '@material-ui/core';
import _ from 'lodash';
import { Spinner } from '../../../components';
import Autocomplete from '@material-ui/lab/Autocomplete';

const axios = require('axios').default;

const selectCart = (state) => state.cart.cart;
const selectTotalPrice = (state) => state.cart.totalPrice;

const CartItems = () => {
  const tnDelvDate = 4;
  const outTnDelvDate = 7;

  const cart = useSelector(selectCart);

  const totalPrice = useSelector(selectTotalPrice);
  const actualPrice = useSelector((state) => state.cart.actualPrice);


  const dispatch = useDispatch();
  const history = useHistory();
  const classes = useStyles();
  const [stateList, setStateList] = useState([]);
  const [districtList, setDistrictList] = useState([]);
  const [collectionPointList, setCollectionPointList] = useState([]);

  const deliveryPreferenceList = [
    '🚚 Transport Office Delivery',
    '📍 Nearest Area Delivery',
    '🏠 Door Delivery (Chennai Only)',
    '✅ No Preference',
  ];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [pickup, setPickup] = useState('');
  const [address, setAddres] = useState('');
  const [packageType, setPackageType] = useState(deliveryPreferenceList[0]);
  const [errorFalg, setErrorFlag] = useState(false);
  const [openSucess, setOpenSucess] = useState(false);
  const [cartList, setCartList] = useState([]);
  const [estimateId, setEstimateId] = useState('');
  const [minOrderErr, setMinOrderErr] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [transportPhone, setTransportPhone] = useState('');
  const [openError, setOpenError] = useState(false);
  const [disableConfirm, setDisableConfirm] = useState(false);
  const [aadhaarFile, setAadhaarFile] = useState(null);

  const handleOrder = () => {
    if (totalPrice.toFixed(2) >= 2000) {
      setMinOrderErr(false);

      if (
        name === '' ||
        phone === '' ||
        city === '' ||
        state === '' ||
        (state !== 'Tamil Nadu' && !aadhaarFile)
      ) {
        setErrorFlag(true);
      } else {
        setDisableConfirm(true);
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('state', state);
        formData.append('address', address);
        formData.append('city', city);
        formData.append('transportPhone', transportPhone);
        formData.append('totalPrice', totalPrice);
        formData.append('pickup', pickup);
        formData.append('order', JSON.stringify(cartList.filter((c) => c.qty)));
        formData.append('deliveryDate', deliveryDate);
        formData.append('packageType', packageType);

        if (state !== 'Tamil Nadu' && aadhaarFile) {
          formData.append('document', aadhaarFile);
        }

        axios
          .post(`${api_url}/estimate`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          })
          .then(async function (res) {
            setEstimateId(res.data.estimateId);
            setOpenSucess(true);
            setDisableConfirm(false);
          })
          .catch(function (error) {
            setOpenError(true);
            setDisableConfirm(false);
            console.log(error);
          });
      }
    } else {
      setMinOrderErr(true);
    }
  };

  useEffect(() => {
    axios
      .get(`${api_url}/collection/state`)
      .then(async function (res) {
        setStateList(
          res.data.states?.sort((a, b) => a.state.localeCompare(b.state))
        );
        setState('Tamil Nadu');
        setAddres('');
        setTransportPhone('');
      })
      .catch(function (error) {
        // handle error
        // dispatch({ type: ERROR, payload: error });
      });
  }, []);

  useEffect(() => {
    if (state)
      axios
        .get(`${api_url}/collection/district?state=${state}`)
        .then(async function (res) {
          setDistrictList(
            res.data.districts?.sort((a, b) =>
              a.district.localeCompare(b.district)
            )
          );
          setAddres('');
          setTransportPhone('');
        });
  }, [state]);

  useEffect(() => {
    if (city)
      axios
        .get(`${api_url}/collection/collectionpoint?district=${city}`)
        .then(async function (res) {
          setCollectionPointList(
            res.data.collectionPoint?.sort((a, b) =>
              a.collectionpoint.localeCompare(b.collectionpoint)
            )
          );
          setAddres('');
          setTransportPhone('');
        });
  }, [city]);

  useEffect(() => {
    if (pickup) {
      const collectionData = collectionPointList.find(
        (p) => p.collectionpoint === pickup
      );
      setAddres(collectionData.address);
      setTransportPhone(collectionData.phone);
    }
  }, [collectionPointList, pickup]);

  useEffect(() => {
    setCartList(_.orderBy(cart, 'code'));
  }, [cart]);

  useEffect(() => {
    const now = new Date();
    const currentHour = now.getHours();
    if (currentHour > 16) {
      now.setDate(now.getDate() + 1);
    }

    if (state === 'Tamil Nadu') {
      now.setDate(now.getDate() + tnDelvDate);
    } else {
      now.setDate(now.getDate() + outTnDelvDate);
    }
    const formattedDate = formatDateToDDMMYYYY(now);
    setDeliveryDate(formattedDate);
  }, [state, city, pickup, stateList]);

  function formatDateToDDMMYYYY(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  }

  function onChangePackageType(e) {
    const selectedPackageType = e.target.value;
    setPackageType(selectedPackageType);
  }

  const amt = actualPrice.toFixed(2) - totalPrice.toFixed(2);

  return (
    <>
      <Grid container spacing={3} justify='center'>
        <List
          className={classes.root}
          style={{
            // maxHeight: 600,
            // overflowY: 'auto',
            overflowX: 'hidden',
            margin: '20px 0px',
            border: '2px #fed007 solid',
            minHeight: 300,
          }}
        >
          {cartList.map((item, index) => (
            <>
              <CartList key={index} {...item} />
              <Divider style={{ padding: '0px 5px' }} />
            </>
          ))}
          <ListItem>
            <Grid container alignItems='center' justify='space-between'>
              <Typography variant='h6'>Total</Typography>
              <Typography variant='h5'>
                {actualPrice.toFixed(2)}
              </Typography>
            </Grid>
          </ListItem>
          <ListItem>
            <Grid container alignItems='center' justify='space-between'>
              <Typography variant='h6'>Less Discount</Typography>
              <Typography variant='h5'>
                (-){amt.toFixed(2)}
              </Typography>
            </Grid>
          </ListItem>

          <Divider />
          <ListItem>
            <Grid container alignItems='center' justify='space-between'>
              <Typography variant='h6'>Amount</Typography>
              <Typography variant='h5'>
                ₹&nbsp;{totalPrice.toFixed(2)}
              </Typography>
            </Grid>
          </ListItem>
        </List>
      </Grid>
      <div className={classes.cardDetails}>
        <Typography
          variant='h4'
          component='p'
          className={classes.total}
          align='center'
          title={totalPrice}
        >
          You save ₹ {amt.toFixed(2)} on this order
        </Typography>

        <Grid container spacing={1} style={{ paddingTop: '10px' }}>
          <Grid item xs={12} md={6}>
            <TextField
              label='Name'
              variant='outlined'
              className={classes.formStyle}
              required
              value={name}
              error={errorFalg && name === ''}
              onChange={(e) => {
                if (e.target.value.length < 30) setName(e.target.value);
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label='Mobile Number'
              variant='outlined'
              className={classes.formStyle}
              required
              error={errorFalg && phone === ''}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>+91</InputAdornment>
                ),
              }}
              value={phone}
              onChange={(e) => {
                const onlyNums = e.target.value.replace(/[^0-9]/g, '');
                if (onlyNums.length <= 10) {
                  setPhone(onlyNums);
                }
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl
              variant='outlined'
              style={{ width: '100%' }}
              error={errorFalg && state === ''}
            >
              <InputLabel>State *</InputLabel>
              <Select
                value={state}
                onChange={(e) => {
                  const val = e.target.value;
                  setState(val);
                  setCity('');
                  setPickup('');
                  if (val === 'Tamil Nadu') {
                    setAadhaarFile(null);
                  }
                }}
                label='State *'
              >
                {stateList?.map((s, index) => {
                  return (
                    <MenuItem key={s + index} value={s.state}>
                      {s.state}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              disabled={!state}
              options={districtList || []}
              getOptionLabel={(option) => option.district || ''}
              noOptionsText='No cities found'
              value={districtList?.find((d) => d.district === city) || null}
              onChange={(event, newValue) => {
                setCity(newValue ? newValue.district : '');
                setPickup('');
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label='City/Town *'
                  variant='outlined'
                  error={errorFalg && city === ''}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Autocomplete
              disabled={!city}
              options={collectionPointList || []}
              getOptionLabel={(option) => option.collectionpoint || ''}
              noOptionsText='No collection points found'
              value={collectionPointList?.find((p) => p.collectionpoint === pickup) || null}
              onChange={(event, newValue) => {
                setPickup(newValue ? newValue.collectionpoint : '');
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label='Collection Point'
                  variant='outlined'
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label='Transport Office Phone'
              variant='outlined'
              className={classes.formStyle}
              value={transportPhone}
              inputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label='Collection Point Address'
              variant='outlined'
              className={classes.formStyle}
              multiline
              rows={3}
              value={address}
              inputProps={{ readOnly: true }}
              error={errorFalg && address === ''}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <FormControl
              variant='outlined'
              style={{ width: '100%' }}
            >
              <InputLabel>Delivery Preference</InputLabel>
              <Select
                value={packageType}
                onChange={(e) => {
                  onChangePackageType(e);
                }}
                label='Delivery Preference'
              >
                {deliveryPreferenceList.map((s, index) => {
                  return (
                    <MenuItem key={s + index} value={s}>
                      {s}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={8}>
            <TextField
              label='Referred by / Delivery Note'
              variant='outlined'
              multiline
              rows={2}
              className={classes.formStyle}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </Grid>
          {state && state !== 'Tamil Nadu' && (
            <Grid item xs={12}>
              <FormControl
                variant='outlined'
                style={{ width: '100%', padding: '10px 0px' }}
                error={errorFalg && !aadhaarFile}
              >
                <Typography
                  variant='body1'
                  style={{
                    marginBottom: '8px',
                    fontWeight: 'bold',
                    color: '#000000',
                  }}
                >
                  Upload Aadhaar Card (Required for transport outside Tamil Nadu) *
                </Typography>
                <input
                  accept='image/png, image/jpeg, image/jpg, application/pdf'
                  style={{ display: 'none' }}
                  id='aadhaar-file-upload'
                  type='file'
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      if (file.size > 5 * 1024 * 1024) {
                        alert('File size exceeds 5MB limit.');
                        return;
                      }
                      setAadhaarFile(file);
                    }
                  }}
                />
                <label htmlFor='aadhaar-file-upload'>
                  <Button
                    variant='contained'
                    component='span'
                    style={{
                      background: '#fed700',
                      color: '#46074e',
                      fontWeight: 'bold',
                      textTransform: 'none',
                    }}
                  >
                    Choose Aadhaar Document
                  </Button>
                </label>
                {aadhaarFile ? (
                  <Typography
                    variant='body2'
                    style={{ marginTop: '8px', color: '#46074e', fontWeight: 'bold' }}
                  >
                    Selected: {aadhaarFile.name}
                  </Typography>
                ) : (
                  errorFalg && (
                    <Typography
                      variant='caption'
                      color='error'
                      style={{ marginTop: '8px', fontWeight: 'bold' }}
                    >
                      Aadhaar card upload is mandatory for transport outside Tamil Nadu.
                    </Typography>
                  )
                )}
              </FormControl>
            </Grid>
          )}
          {/* Commanded due to online order closed. Need to uncommand when resuming the Online Order*/}

          {/* <Grid item xs={12} md={12} sx={{ display: 'none'}}>
            <Typography
              variant='h4'
              component='p'
              className={classes.total}
              align='center'
              title={totalPrice}
             
            >
              Delivery Date : {deliveryDate}
            </Typography>
          </Grid> */}

          <Button
            size='large'
            type='button'
            variant='contained'
            className={classes.btnAdd}
            startIcon={disableConfirm ? <Spinner /> : <NextWeekIcon />}
            aria-label='order now'
            fullWidth
            onClick={() => handleOrder()}
            style={{ fontWeight: 'bold', background: '#fb641b' }}
            disabled={disableConfirm}
          >
            {disableConfirm ? (
              'Sending your estimate, Please wait...!'
            ) : (
              <>
                Confirm Estimate :&nbsp;
                <p style={{ fontSize: '18px' }}>
                  ₹&nbsp;<strong>{totalPrice.toFixed(2)}</strong>
                </p>
              </>
            )}
          </Button>
          {minOrderErr && totalPrice.toFixed(2) < 2000 && (
            <h5 style={{ color: 'red' }}>Please order above ₹ 2000</h5>
          )}
          {/* <p style={{color: '#1900FF'}}>Diwali Online Booking Closed: Please note that our Diwali online booking has closed as of October 20, 2024. We will resume sending parcels starting November 5th for Christmas and New Year.</p>
          <p style={{color:'#1900FF'}}>For any queries or clarifications, feel free to call us at 9094333005.</p>
          <p className='blink'>For direct shopping, please visit our Sivakasi Depot or our Chennai retail outlet at Mogappair West, opposite D.R. Super Market.</p> */}
        </Grid>
      </div>
      {openSucess && (
        <SuccessDialog
          open={openSucess}
          handleClose={() => {
            setOpenSucess(false);
            dispatch(cartActions.clearCart());
            window.open(
              `${api_url}/product/estimatePdf/${estimateId}.pdf`,
              '_blank'
            );
            history.push('/products');
          }}
          estimateId={estimateId}
          name={name}
          deliveryDate={deliveryDate}
        />
      )}
      {openError && (
        <ErrorDialog
          open={openError}
          handleClose={() => {
            setOpenError(false);
            dispatch(cartActions.clearCart());

            history.push('/products');
          }}
          name={name}
        />
      )}
    </>
  );
};

export default CartItems;
