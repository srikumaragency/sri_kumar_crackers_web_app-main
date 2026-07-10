import React, { useState } from 'react';
import { makeStyles, useTheme } from '@material-ui/core/styles';
import { Card, CardContent, CardMedia, IconButton, Typography, Grid, TextField } from '@material-ui/core';
import Modal from '../../../Modal/Modal';
import { useDispatch, useSelector } from 'react-redux';
import allActions from '../../../../store/actions';
import { api_url } from '../../../../config';
import DeleteIcon from '@material-ui/icons/Delete';
import SkipPreviousIcon from '@material-ui/icons/SkipPrevious';
import PlayArrowIcon from '@material-ui/icons/PlayArrow';
import SkipNextIcon from '@material-ui/icons/SkipNext';
import RemoveCircleIcon from '@material-ui/icons/RemoveCircle';
import AddIcon from '@material-ui/icons/Add';
import RemoveIcon from '@material-ui/icons/Remove';

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
        background: '#fff39b'
    },
    details: {
        display: 'flex',
        flexDirection: 'column',
    },
    content: {
        flex: '1 0 auto',
    },
    cover: {
        width: 121,
        height: 168
    },
    controls: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 15
        // paddingLeft: theme.spacing(1),
        // paddingBottom: theme.spacing(1),

    },
    playIcon: {
        height: 38,
        width: 38,
    },
}));

export default function SmallProduct({ code, image, title, price, qty, discountedPrice }) {
    const classes = useStyles();
    const theme = useTheme();
    const dispatch = useDispatch()
    const [showModal, setShowModal] = useState(false);
    // const [qty, setQty] = useState()
    const { cart } = useSelector((state) => state.cart)

    const handleChange = (e) => {
        console.log(e.target.value)
        if (e.target.value === '') {
            dispatch(allActions.cartActions.zeroProduct(code))
        } else {
            dispatch(allActions.cartActions.addToCart(code, title, price, '', '', image, e.target.value, discountedPrice))
        }
    }
    const p = cart.find(a => a.code === code)?.qty || ''

    return (
        <Card className={classes.root}>
            <CardMedia
                className={classes.cover}
                image={`${api_url}/image/gallery/${image}`}
                title={title}
                onClick={() => setShowModal(!showModal)}
                onError={process.env.PUBLIC_URL + `/Imgs/Default.jpg`}
                component="img"
            />
            <div className={classes.details}>
                <CardContent className={classes.content}>
                    <Grid container>
                        <Grid item xs={12}>
                            <Typography variant="h6" component="h2" style={{ fontWeight: 'bold' }} noWrap>
                                {title}
                            </Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <Typography
                                gutterBottom
                                variant="h6"
                                component="h5"
                                // align="right"
                                className={classes.price}
                            // title={price ? price.toFixed(2) : '-'}
                            >
                                {/* ₹{price ? price.toFixed(2) : '-'} */}
                                Price :

                            </Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <Typography
                                gutterBottom
                                variant="overline"
                                component="p"
                                // align="left"
                                color="textPrimary"
                                style={{ textDecoration: 'line-through' }}
                            >
                                ₹{price ? price : '-'}
                            </Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <Typography
                                gutterBottom
                                variant="h6"
                                component="h4"
                                // align="right"
                                className={classes.price}
                            // title={price ? price.toFixed(2) : '-'}
                            >
                                ₹{discountedPrice ? discountedPrice : '-'}
                            </Typography>
                        </Grid>
                    </Grid>
                </CardContent>
                <div className={classes.controls}>
                    <div>
                        <Typography variant='p'>Qty : </Typography>
                        <TextField variant='outlined' type='number' style={{ width: 70, padding: 5, background: '#ffff' }}
                            label={'Qty'} onChange={handleChange} value={p}></TextField>
                    </div>
                    <IconButton style={{ color: '#46074E', background: '#fed700', border: '2px rgb(189 189 189) solid', marginRight: '5px' }}
                        onClick={() => dispatch(allActions.cartActions.removeItem(code))}
                    >
                        <DeleteIcon />
                    </IconButton>
                </div>
            </div>
            {showModal && (
                <Modal showModal={showModal} setShowModal={setShowModal} img={image} />
            )}
        </Card>
    );
}
