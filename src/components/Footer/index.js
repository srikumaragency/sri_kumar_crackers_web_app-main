import React from 'react'
import { Grid, Typography, List, ListItem, ListItemAvatar, ListItemText } from '@material-ui/core';


export default function Footer() {
    return (
        <Grid container  style={{ background: '#47084e' }}>
            <Grid item xs={12} direction='column' style={{textAlign :'center' , padding:'10px'}}>
                <Typography variant='h6' style={{color: '#fbca1e'}}>
                    License No. 206/2025 | © Sri Kumar Crackers - All rights reserved.
                </Typography>
                <Typography variant='h7' style={{color: '#ffff'}}>
                    Developed & maintained by Ituz Solutions Private Limited
                </Typography>
                <br></br>
                <Typography variant='h7' style={{color: '#ffff'}}>
                    www.ituzsolutions.com
                </Typography>
            </Grid>
        </Grid>
    )
}