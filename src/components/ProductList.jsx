import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import VisibilityIcon from '@mui/icons-material/Visibility';

function ProductList({ products, onViewDetail, onUpdateQuantity, onAddToCart }) {
  return (
    <Grid container spacing={3}>
      {products.map((product) => {
        const subtotal = product.price * product.quantity;
        const isLowStock = product.quantity < 5;
        
        return (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              border: isLowStock ? '2px solid #ff9800' : '1px solid #e0e0e0'
            }}>
              {/* Low Stock Warning */}
              {isLowStock && (
                <Box sx={{ 
                  bgcolor: '#ff9800', 
                  color: 'white', 
                  textAlign: 'center',
                  py: 0.5,
                  borderTopLeftRadius: 4,
                  borderTopRightRadius: 4
                }}>
                  <Typography variant="caption">LOW STOCK</Typography>
                </Box>
              )}
              
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={product.name}
                sx={{ objectFit: 'cover' }}
              />
              
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" component="h2">
                    {product.name}
                  </Typography>
                  <Chip label={product.category} size="small" color="primary" />
                </Box>
                
                <Typography variant="body2" color="text.secondary" paragraph>
                  {product.description.substring(0, 100)}...
                </Typography>
                
                <Box sx={{ mt: 'auto' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" color="primary">
                      ${product.price.toFixed(2)}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton 
                        size="small" 
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        disabled={product.quantity <= 0}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 1 }}>{product.quantity}</Typography>
                      <IconButton 
                        size="small" 
                        onClick={() => onUpdateQuantity(product.id, 1)}
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </Box>
                  
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Subtotal: ${subtotal.toFixed(2)}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Button
                      size="small"
                      startIcon={<VisibilityIcon />}
                      onClick={() => onViewDetail(product)}
                    >
                      View Details
                    </Button>
                    
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<AddShoppingCartIcon />}
                      onClick={() => onAddToCart(product)}
                      disabled={product.quantity === 0}
                    >
                      Add to Cart
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

export default ProductList;