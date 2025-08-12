import React from 'react';
import {
  Container,
  Divider,
  Grid,
  Typography,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  // Switch
} from '@material-ui/core';
import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Spinner } from '../../components';
import ProductSmall from './ProductSmal/ProductSmall';
import { useLocation } from 'react-router-dom';
import allActions from '../../store/actions';

import useStyles from './styles';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

const Products = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const loading = useSelector((state) => state.products.loading);
  const classes = useStyles();
  const [productList, setProductList] = useState([]);
  // const [accordionStatus, setAccordionStatus] = useState(true)
  const myRef = useRef(null);
  const refs = useRef({});

  useEffect(() => {
    dispatch(allActions.productsActions.fetchProducts());
    dispatch(allActions.cartActions.addPackagingPrice(0));
  }, [dispatch]);

  useEffect(() => {
    setProductList(products);
  }, [products]);

  useEffect(() => {
    if (!location?.state?.pointTo) window.scrollTo(0, myRef.current.focus);
  }, [location?.state?.pointTo]);

  useEffect(() => {
    if (location?.state?.pointTo && Object.keys(refs).length > 0) {
      setTimeout(() => {
        if (refs?.current) {
          refs?.current?.[location.state.pointTo]?.scrollIntoView({
            behavior: 'smooth',
          });
        }
      }, 500);
    }
  }, [location, refs]);

  return (
    <Grid style={{ margin: '10px 0px' }} ref={myRef}>
      <Container maxWidth='lg' className={classes.container}>
        {loading ? (
          <Spinner />
        ) : (
          <>
            {productList.map((category, index) => {
              return (
                <Accordion
                  defaultExpanded={true}
                  variant='outlined'
                  key={index}
                  ref={(el) => (refs.current[category.name] = el)}
                  style={{ scrollMarginTop: '130px', width: '100%' }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon style={{ color: '#ffff' }} />}
                    style={{ background: '#46074e' }}
                  >
                    <Typography
                      variant='h6'
                      component='h2'
                      style={{ color: '#ffff' }}
                    >
                      {category.name}
                    </Typography>
                  </AccordionSummary>
                  <Divider />
                  <AccordionDetails
                    className={classes.accordion}
                    style={{ background: '#ffffcc' }}
                  >
                    <Grid container justify='flex-start' spacing={3}>
                      {category.products.map((product) => (
                        <Grid key={product.code} item xs={12} sm={6} lg={4}>
                          <ProductSmall
                            {...product}
                            category={category.name}
                            isDiscount={category.isDiscountApplicable}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          </>
        )}
      </Container>
      {/* <div role="presentation" className={classes.whatsapp} onClick={() => { history.push('/cart')}}>
        <Fab
          size="small"
        >
          <ShoppingCartIcon  style={{color : 'rgb(70, 7, 78)'}}/>
        </Fab>
      </div> */}
    </Grid>
  );
};

export default Products;
