import React, { useEffect, useRef, useState } from 'react'
import { Grid, Typography, List, ListItem, ListItemAvatar, ListItemText } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import Slider from '../Products/Slider/Slider'
import PriceListDialog from './PriceList'
import { useHistory } from 'react-router-dom';
import { useSelector } from 'react-redux';

const useStyles = makeStyles(() => ({
    gridStyle: {
        borderRadius: '25px',
        '&:hover': {
            background: "#ffff",
            border: '2px solid #fed700',
            boxShadow: 'rgb(255 255 255 / 50%) 0px 3px 10px, rgb(255 255 255 / 40%) 1px 4px 9px inset',
            "& $gridTextStyle": {
                color: "#47084e",
                fontWeight: 'bold',
              
            }
        },
        '&:focus': {
            background: "#ffff",
            border: '2px solid #fed700',
            boxShadow: 'rgb(255 255 255 / 50%) 0px 3px 10px, rgb(255 255 255 / 40%) 1px 4px 9px inset',
            "& $gridTextStyle": {
                color: "#47084e",
                fontWeight: 'bold',
            }
        }
    },
    gridTextStyle: { color: '#ffff', fontWeight: 'bold' }
}))

export default function ComingSoon() {

    const classes = useStyles();

    const contactDetails = [
        {
            name: 'Location',
            info: '12/417/4, Jeyam Nagar,\nRathnapuri Nagar,Sivakasi-626189.',
            landmark: 'Sivakasi to Sattur Road',
            action: () => { window.open('https://maps.app.goo.gl/vDdnKfquNJg1YdQ89', "_blank") }
        },

    ]

    const socialMedia = [
        {
            name: 'facebook',
            action: () => { window.open('https://www.facebook.com/srikumarcrackers', "_blank") }
        },
        {
            name: 'youtube',
            action: () => { window.open('https://youtube.com/channel/UC1Lr_DokfuWOJ7mw0SCCCNA', "_blank") }
        },
        {
            name: 'instagram',
            action: () => { window.open('https://www.instagram.com/invites/contact/?i=12zafykfmz449&utm_content=oviwair', "_blank") }
        },
    ]

    const products = useSelector((state) => state.products.products);
    const history = useHistory()
    const myRef = useRef(null)
    const [category, setCategory] = useState([])

    useEffect(() => {
        window.scrollTo(0, myRef.current.focus)
    }, [])


    useEffect(() => {
        setCategory(products.filter(p => products.length > 0).map(a => a.name))
    }, [products])

    const imageErrorSrc = process.env.PUBLIC_URL + `/Imgs/Category/GIFT BOXES.png`

    return <Grid ref={myRef}>
        <Slider />
        <Grid container direction="row"
            justifyContent="center"
            alignItems="center" style={{ textAlign: 'center' }}>
            <Grid container item xs={12} justifyContent="center"
                alignItems="center" style={{ margin: '40px 0px' }} >
                <Grid item xs={0} md={2} />
                <Grid item xs={12} md={8}
                    style={{ background: '#47084e', height: 'fit-content', borderRadius: '20px', padding: 20, boxShadow: '0px 3px 10px rgb(222 20 244 / 50%), inset 1px 4px 9px rgb(255 255 255 / 40%)' }}>
                    <Grid container spacing={3} >
                        <Grid item xs={12}>
                            <Typography variant='h6' style={{ color: '#fed700', fontWeight: 'bold' }}>
                                Our Products
                            </Typography>
                        </Grid>
                        <Grid item xs={12}>
                            <Grid container
                                spacing={3}
                                direction="row"
                                justifyContent="flex-start"
                                alignItems="center" >
                                {
                                    category.map(c => {
                                        return <Grid item xs={6} md={3} className={classes.gridStyle} onClick={() => {
                                            history.push({
                                                pathname: '/products',
                                                state: { pointTo: c }
                                            })
                                        }} >
                                            <img style={{
                                                cursor: 'pointer', margin: '5px', width: '100%'
                                            }} src={process.env.PUBLIC_URL + `/Imgs/Category/${c}.png`} 
                                            onError={(e) => (e.target.onerror = null, e.target.src = imageErrorSrc)}
                                            />
                                            <Typography variant='p' className={classes.gridTextStyle}>{c}</Typography>
                                        </Grid>
                                    })
                                }

                            </Grid>
                        </Grid>
                        <Grid item xs={12}>
                            <img style={{ width: '300px', cursor: 'pointer' }}
                                src={process.env.PUBLIC_URL + `/Imgs/ORDER_NOW.gif`}
                                onClick={() => {
                                    history.push('/products')
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            {socialMedia.map(sMedia => {
                                return <img style={{
                                    width: '45px', cursor: 'pointer', margin: '5px', border: '3px white solid',
                                    boxShadow: 'rgb(255 255 255 / 50%) 0px 3px 10px, rgb(255 255 255 / 40%) 1px 4px 9px inset',
                                    borderRadius: '25px'
                                }}
                                    src={process.env.PUBLIC_URL + `/Imgs/${sMedia.name}.png`}
                                    onClick={() => {
                                        sMedia.action()
                                    }}
                                />
                            })}
                        </Grid>
                        <Grid item xs={12}>                            
                            <PriceListDialog />
                            <br></br>
                            <br></br>
                            <Typography variant='caption' style={{ color: '#ffff', fontWeight: 'bold' }}>
                              Disclaimer<br></br>
In accordance with the Supreme Court Order of 2018, the online sale, purchase, or transaction of firecrackers is strictly prohibited in India.
This website does not support or facilitate the sale, purchase, or online ordering of firecrackers. Our service is limited to providing price information and estimation tools for reference purposes only.
No purchase, order, or sale can be made through this site. By continuing to use this website, you acknowledge and agree to this policy.
We operate as a 100% legal and licensed business under License No: 206/2025.  
                            </Typography>
                        </Grid>
                        <Grid container
                            direction="row"
                            justifyContent="center"
                            alignItems="center" >
                            <Grid item xs={0} md={3} />
                            <Grid spacing={3} item xs={12} md={6}>
                                <List sx={{ width: '100%' }}>
                                    {
                                        contactDetails.map(cDetail => {
                                            return (<ListItem onClick={() => {
                                                cDetail.action()
                                            }} style={{ cursor: 'pointer' }}>
                                                <ListItemAvatar>

                                                    <img style={{ width: '45px', padding: '5px' }}
                                                        src={process.env.PUBLIC_URL + `/Imgs/${cDetail.name}.jpg`}
                                                    />

                                                </ListItemAvatar>
                                                <ListItemText primary={cDetail.info} secondary={<Typography variant='h7' style={{ color: '#ffff' }}> {cDetail.landmark || ''}</Typography>} style={{ color: '#ffff' }} />
                                               
                                            </ListItem>)
                                        })
                                    }</List>
                            </Grid>

                        </Grid>
                    </Grid>
                    <Grid item xs={0} md={3} />
                </Grid>
            </Grid>
        </Grid>
    </Grid>
}