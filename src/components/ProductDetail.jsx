import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
  Grid,
  Divider,
  IconButton
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

function ProductDetail({ product, onBack, onAddToCart }) {
  const specifications = product.specification.split(',').map(spec => spec.trim());
  
  return (
    <Card>
      <Box sx={{ p: 2 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={onBack}
          sx={{ mb: 2 }}
        >
          Back to Products
        </Button>
      </Box>
      
      <Grid container spacing={3} sx={{ p: 3 }}>
        {/* Product Image */}
        <Grid item xs={12} md={6}>
          <CardMedia
            component="img"
            image={product.image}
            alt={product.name}
            sx={{ 
              width: '100%', 
              height: 'auto',
              borderRadius: 2,
              boxShadow: 3
            }}
          />
        </Grid>
        
        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Typography variant="h4" gutterBottom>
                {product.name}
              </Typography>
              <Chip label={product.category} color="primary" />
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Rating value={product.rating} precision={0.5} readOnly />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({product.rating}/5)
              </Typography>
            </Box>
            
            <Typography variant="h3" color="primary" gutterBottom>
              ${product.price.toFixed(2)}
            </Typography>
            
            <Box sx={{ 
              display: 'inline-block', 
              bgcolor: product.quantity < 5 ? '#ff9800' : '#4caf50', 
              color: 'white',
              px: 2, 
              py: 0.5, 
              borderRadius: 1,
              mb: 3
            }}>
              <Typography variant="subtitle2">
                {product.quantity} in stock
                {product.quantity < 5 && ' (Low Stock)'}
              </Typography>
            </Box>
            
            <Typography variant="h6" gutterBottom>
              Description
            </Typography>
            <Typography variant="body1" paragraph>
              {product.description}
            </Typography>
            
            <Divider sx={{ my: 3 }} />
            
            <Typography variant="h6" gutterBottom>
              Specifications
            </Typography>
            <Grid container spacing={1}>
              {specifications.map((spec, index) => (
                <Grid item xs={6} key={index}>
                  <Typography variant="body2" color="text.secondary">
                    • {spec}
                  </Typography>
                </Grid>
              ))}
            </Grid>
            
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h5">
                Total: ${(product.price * product.quantity).toFixed(2)}
              </Typography>
              
              <Button
                variant="contained"
                size="large"
                startIcon={<AddShoppingCartIcon />}
                onClick={() => onAddToCart(product)}
                disabled={product.quantity === 0}
                sx={{ px: 4 }}
              >
                Add to Cart
              </Button>
            </Box>
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  );
}

export default ProductDetail;