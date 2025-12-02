import React, { useState } from 'react';
import ProductList from './components/ProductList.jsx';
import AddProductDialog from './components/AddProductDialog.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Container, 
  Box,
  Snackbar,
  Alert,
  Tabs,
  Tab,
  Paper,
  Badge
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AddIcon from '@mui/icons-material/Add';
import InventoryIcon from '@mui/icons-material/Inventory';
import './App.css';

function App() {
  // Initial products data
  const initialProducts = [
    // Electronics Category (6 products)
    {
      id: 1,
      name: 'Wireless Bluetooth Headphones',
      category: 'Electronics',
      price: 89.99,
      quantity: 10,
      description: 'High-quality wireless headphones with noise cancellation and 20-hour battery life',
      specification: 'Battery: 20hrs, Connectivity: Bluetooth 5.0, Noise Cancellation: Active',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      name: 'Smartphone Pro Max',
      category: 'Electronics',
      price: 999.99,
      quantity: 15,
      description: 'Latest flagship smartphone with 5G capability and triple camera system',
      specification: 'RAM: 8GB, Storage: 256GB, Camera: 48MP, Battery: 4500mAh',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop'
    },
    {
      id: 3,
      name: 'Gaming Laptop',
      category: 'Electronics',
      price: 1499.99,
      quantity: 7,
      description: 'High-performance gaming laptop with RTX graphics card',
      specification: 'Processor: i7, Graphics: RTX 3060, RAM: 16GB, Storage: 1TB SSD',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop'
    },
    {
      id: 4,
      name: 'Smart Watch Series 5',
      category: 'Electronics',
      price: 299.99,
      quantity: 12,
      description: 'Advanced smartwatch with health monitoring and GPS',
      specification: 'Battery: 2 days, Waterproof: 50m, GPS: Yes, Heart Rate Monitor: Yes',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
    },
    {
      id: 5,
      name: 'Wireless Earbuds Pro',
      category: 'Electronics',
      price: 199.99,
      quantity: 8,
      description: 'True wireless earbuds with active noise cancellation',
      specification: 'Battery: 6hrs (24 with case), Water Resistance: IPX4, Connectivity: Bluetooth 5.2',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1590658165737-15a047b8b5e7?w=400&h=400&fit=crop'
    },
    {
      id: 6,
      name: 'Tablet Pro',
      category: 'Electronics',
      price: 649.99,
      quantity: 6,
      description: 'Premium tablet with stylus support for creative work',
      specification: 'Screen: 11-inch, Storage: 128GB, RAM: 8GB, Stylus Support: Yes',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop'
    },

    // Furniture Category (5 products)
    {
      id: 7,
      name: 'Ergonomic Office Chair',
      category: 'Furniture',
      price: 299.99,
      quantity: 5,
      description: 'Comfortable chair for long working hours with lumbar support',
      specification: 'Material: Mesh, Weight Capacity: 300lbs, Adjustable: Height, Armrests',
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop'
    },
    {
      id: 8,
      name: 'Modern Desk',
      category: 'Furniture',
      price: 249.99,
      quantity: 4,
      description: 'Minimalist desk with cable management system',
      specification: 'Dimensions: 60" x 30", Material: Solid Wood, Color: Walnut',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop'
    },
    {
      id: 9,
      name: 'Bookshelf',
      category: 'Furniture',
      price: 159.99,
      quantity: 9,
      description: '5-tier bookshelf with adjustable shelves',
      specification: 'Height: 72", Width: 31", Depth: 12", Material: Engineered Wood',
      rating: 4.1,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'
    },
    {
      id: 10,
      name: 'Sofa Set',
      category: 'Furniture',
      price: 899.99,
      quantity: 3,
      description: '3-seater sofa with 2 matching armchairs',
      specification: 'Material: Fabric, Color: Gray, Dimensions: 84" x 36" x 34"',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'
    },
    {
      id: 11,
      name: 'Bed Frame',
      category: 'Furniture',
      price: 499.99,
      quantity: 6,
      description: 'Queen size bed frame with built-in storage',
      specification: 'Size: Queen, Material: Solid Wood, Storage: 4 drawers',
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop'
    },

    // Home Appliances Category (6 products)
    {
      id: 12,
      name: 'Coffee Maker',
      category: 'Home Appliances',
      price: 49.99,
      quantity: 3,
      description: 'Automatic drip coffee maker with programmable timer',
      specification: 'Capacity: 12 cups, Programmable: Yes, Warranty: 1 year',
      rating: 4.0,
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop'
    },
    {
      id: 13,
      name: 'Blender Pro',
      category: 'Home Appliances',
      price: 89.99,
      quantity: 8,
      description: 'High-speed blender for smoothies and food processing',
      specification: 'Power: 1500W, Speeds: 10, Jar Capacity: 64oz, Dishwasher Safe: Yes',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1553531889-e6cf4d692b1b?w=400&h=400&fit=crop'
    },
    {
      id: 14,
      name: 'Air Purifier',
      category: 'Home Appliances',
      price: 199.99,
      quantity: 11,
      description: 'HEPA air purifier for large rooms with smart sensors',
      specification: 'Coverage: 500 sq ft, Filters: 3-stage, Noise Level: 25 dB',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=400&fit=crop'
    },
    {
      id: 15,
      name: 'Robot Vacuum',
      category: 'Home Appliances',
      price: 349.99,
      quantity: 7,
      description: 'Smart robot vacuum with app control and mapping',
      specification: 'Battery: 120 mins, Navigation: Laser mapping, Self-charging: Yes',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'
    },
    {
      id: 16,
      name: 'Microwave Oven',
      category: 'Home Appliances',
      price: 129.99,
      quantity: 14,
      description: 'Countertop microwave with convection cooking',
      specification: 'Capacity: 1.1 cu ft, Power: 1000W, Features: Sensor cooking',
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1590736969954-61e6bc4f56a4?w=400&h=400&fit=crop'
    },
    {
      id: 17,
      name: 'Air Fryer',
      category: 'Home Appliances',
      price: 79.99,
      quantity: 9,
      description: 'Digital air fryer with multiple cooking presets',
      specification: 'Capacity: 5.8 qt, Temperature Range: 180°F-400°F, Digital Display: Yes',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop'
    },

    // Clothing Category (4 products)
    {
      id: 18,
      name: 'Winter Jacket',
      category: 'Clothing',
      price: 129.99,
      quantity: 2,
      description: 'Waterproof winter jacket with thermal insulation',
      specification: 'Material: Nylon, Insulation: Down, Waterproof: Yes, Pockets: 4',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'
    },
    {
      id: 19,
      name: 'Running Shoes',
      category: 'Clothing',
      price: 89.99,
      quantity: 12,
      description: 'Lightweight running shoes with cushioning technology',
      specification: 'Weight: 280g, Cushioning: Gel, Breathable: Yes, Water-resistant: No',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
    },
    {
      id: 20,
      name: 'Casual T-Shirt',
      category: 'Clothing',
      price: 24.99,
      quantity: 25,
      description: 'Premium cotton t-shirt with comfortable fit',
      specification: 'Material: 100% Cotton, Fit: Regular, Colors: Multiple',
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
    },
    {
      id: 21,
      name: 'Jeans',
      category: 'Clothing',
      price: 59.99,
      quantity: 18,
      description: 'Slim fit jeans with stretch fabric',
      specification: 'Material: Denim with Elastane, Fit: Slim, Wash: Dark',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'
    },

    // Books Category (4 products)
    {
      id: 22,
      name: 'Programming Guide',
      category: 'Books',
      price: 39.99,
      quantity: 15,
      description: 'Comprehensive guide to modern web development',
      specification: 'Pages: 450, Format: Paperback, Language: English',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop'
    },
    {
      id: 23,
      name: 'Cookbook',
      category: 'Books',
      price: 29.99,
      quantity: 8,
      description: 'Collection of easy-to-make recipes for beginners',
      specification: 'Pages: 320, Recipes: 150, Format: Hardcover',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop'
    },
    {
      id: 24,
      name: 'Science Fiction Novel',
      category: 'Books',
      price: 14.99,
      quantity: 22,
      description: 'Bestselling science fiction epic',
      specification: 'Pages: 380, Format: Paperback, Series: Book 1',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop'
    },
    {
      id: 25,
      name: 'Self-Help Book',
      category: 'Books',
      price: 19.99,
      quantity: 11,
      description: 'Guide to personal development and productivity',
      specification: 'Pages: 280, Format: Paperback, Language: English',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=400&fit=crop'
    }
  ];

  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);

  // Calculate total
  const total = products.reduce((sum, product) => {
    return sum + (product.price * product.quantity);
  }, 0);

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  // Add new product
  const handleAddProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      id: products.length + 1
    };
    setProducts([...products, productWithId]);
    setSnackbar({
      open: true,
      message: 'Product added successfully!',
      severity: 'success'
    });
  };

  // Update product quantity
  const handleUpdateQuantity = (id, change) => {
    setProducts(products.map(product => {
      if (product.id === id) {
        const newQuantity = product.quantity + change;
        return { ...product, quantity: newQuantity >= 0 ? newQuantity : 0 };
      }
      return product;
    }));
  };

  // Add to cart
  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setSnackbar({
      open: true,
      message: 'Added to cart!',
      severity: 'success'
    });
  };

  // Update cart item quantity
  const handleUpdateCartQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
          return null; // Will be filtered out
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item !== null));
  };

  // Remove from cart
  const handleRemoveFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Filter products by category
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Count low stock items (quantity < 5)
  const lowStockCount = products.filter(p => p.quantity < 5).length;

  return (
    <div className="App">
      {/* Header */}
      <AppBar position="static" sx={{ 
        bgcolor: '#2c3e50',
        background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)'
      }}>
        <Toolbar>
          <InventoryIcon sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Product Management System
          </Typography>
          <Badge badgeContent={cart.length} color="error" sx={{ mr: 2 }}>
            <Button 
              variant="outlined"
              onClick={() => setActiveTab(1)}
              startIcon={<ShoppingCartIcon />}
              sx={{ 
                borderRadius: 3,
                borderColor: 'rgba(255,255,255,0.5)',
                color: 'white',
                fontWeight: 'bold',
                px: 3,
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              Cart ${cartTotal.toFixed(2)}
            </Button>
          </Badge>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, px: { xs: 2, sm: 3 } }}>
        {/* Dashboard Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between', 
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: 2,
            mb: 3 
          }}>
            <Box>
              <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
                Product Inventory Dashboard
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Manage your products, track inventory, and process orders
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: 'stretch' }}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={() => setOpenDialog(true)}
                sx={{ 
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 'bold',
                  px: 3,
                  py: 1.5,
                  boxShadow: 3,
                  minWidth: 200
                }}
              >
                Add New Product
              </Button>
              
              <Paper 
                elevation={3}
                sx={{ 
                  px: 3, 
                  py: 2, 
                  borderRadius: 2,
                  minWidth: 180,
                  textAlign: 'center',
                  border: '2px solid',
                  borderColor: 'primary.main',
                  bgcolor: 'primary.light',
                  color: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}
              >
                <Typography variant="subtitle2" sx={{ opacity: 0.9, fontSize: '0.8rem' }}>
                  Total Inventory Value
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  ${total.toFixed(2)}
                </Typography>
              </Paper>
            </Box>
          </Box>
          
          {/* Stats Cards */}
          <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 2, 
            mb: 3 
          }}>
            <Paper 
              elevation={2}
              sx={{ 
                flex: 1,
                minWidth: 150,
                p: 2,
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                textAlign: 'center'
              }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Total Products
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="primary">
                {products.length}
              </Typography>
            </Paper>
            
            <Paper 
              elevation={2}
              sx={{ 
                flex: 1,
                minWidth: 150,
                p: 2,
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                textAlign: 'center',
                borderColor: lowStockCount > 0 ? '#ff9800' : '#e0e0e0',
                bgcolor: lowStockCount > 0 ? '#fff8e1' : 'white'
              }}
            >
              <Typography variant="subtitle2" color={lowStockCount > 0 ? '#ff9800' : 'text.secondary'}>
                Low Stock Items
              </Typography>
              <Typography variant="h4" fontWeight="bold" color={lowStockCount > 0 ? '#ff9800' : 'primary'}>
                {lowStockCount}
              </Typography>
            </Paper>
            
            <Paper 
              elevation={2}
              sx={{ 
                flex: 1,
                minWidth: 150,
                p: 2,
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                textAlign: 'center'
              }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Categories
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="primary">
                {categories.length - 1}
              </Typography>
            </Paper>
            
            <Paper 
              elevation={2}
              sx={{ 
                flex: 1,
                minWidth: 150,
                p: 2,
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                textAlign: 'center'
              }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Cart Items
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="secondary">
                {cart.length}
              </Typography>
            </Paper>
          </Box>
          
          {/* Enhanced Category Filter with Borders */}
          <Paper 
            elevation={3}
            sx={{ 
              borderRadius: 2,
              border: '2px solid #e0e0e0',
              overflow: 'hidden',
              bgcolor: '#fafafa',
              mb: 3
            }}
          >
            <Box sx={{ 
              p: 2, 
              bgcolor: '#f5f7fa',
              borderBottom: '2px solid #e0e0e0'
            }}>
              <Typography variant="h6" fontWeight="bold" color="primary">
                Filter by Category
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Click on a category to filter products
              </Typography>
            </Box>
            
            <Box sx={{ 
              display: 'flex', 
              flexWrap: 'wrap',
              p: 1
            }}>
              {categories.map((category, index) => {
                const categoryCount = category === 'All' 
                  ? products.length 
                  : products.filter(p => p.category === category).length;
                const isSelected = selectedCategory === category;
                
                return (
                  <Box
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    sx={{
                      flex: '1 0 auto',
                      minWidth: { xs: '100%', sm: '50%', md: '20%' },
                      m: 0.5,
                      py: 2,
                      px: 2,
                      textAlign: 'center',
                      cursor: 'pointer',
                      borderRadius: 1,
                      border: isSelected ? '3px solid' : '2px solid',
                      borderColor: isSelected ? 'primary.main' : '#e0e0e0',
                      bgcolor: isSelected ? 'primary.light' : 'white',
                      color: isSelected ? 'primary.dark' : 'text.primary',
                      fontWeight: isSelected ? 'bold' : 'normal',
                      position: 'relative',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 2,
                        borderColor: isSelected ? 'primary.main' : '#bdbdbd',
                        bgcolor: isSelected ? 'primary.light' : '#f5f5f5'
                      },
                      '&::before': isSelected ? {
                        content: '""',
                        position: 'absolute',
                        top: -3,
                        left: -3,
                        right: -3,
                        bottom: -3,
                        border: '2px solid',
                        borderColor: 'primary.light',
                        borderRadius: 2,
                        animation: 'pulse 2s infinite'
                      } : {}
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ 
                      fontSize: '1rem', 
                      mb: 0.5,
                      fontWeight: isSelected ? 'bold' : '600'
                    }}>
                      {category}
                    </Typography>
                    <Box sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: isSelected ? 'primary.main' : '#f0f0f0',
                      color: isSelected ? 'white' : 'text.secondary',
                      py: 0.5,
                      px: 1.5,
                      borderRadius: 4,
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      minWidth: 60
                    }}>
                      {categoryCount} items
                    </Box>
                    {isSelected && (
                      <Box sx={{
                        position: 'absolute',
                        top: -8,
                        right: -8,
                        bgcolor: 'primary.main',
                        color: 'white',
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontWeight: 'bold'
                      }}>
                        ✓
                      </Box>
                    )}
                  </Box>
                );
              })}
            </Box>
            
            {/* Selected Category Info */}
            {selectedCategory !== 'All' && (
              <Box sx={{ 
                p: 2, 
                bgcolor: '#e8f5e9',
                borderTop: '1px solid #c8e6c9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <Typography variant="subtitle2" color="success.dark">
                  Showing products from <strong>{selectedCategory}</strong> category
                </Typography>
                <Button 
                  size="small" 
                  onClick={() => setSelectedCategory('All')}
                  sx={{ textTransform: 'none' }}
                >
                  Clear Filter
                </Button>
              </Box>
            )}
          </Paper>
        </Box>

        {/* Main Content Tabs */}
        <Paper elevation={2} sx={{ borderRadius: 2, mb: 4, overflow: 'hidden' }}>
          <Tabs 
            value={activeTab} 
            onChange={(e, newValue) => setActiveTab(newValue)} 
            sx={{
              borderBottom: '2px solid',
              borderColor: 'divider',
              bgcolor: '#f5f7fa',
              '& .MuiTab-root': {
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 'bold',
                py: 2,
                px: 3,
                minHeight: 'auto',
                borderRight: '1px solid',
                borderColor: 'divider',
                '&:last-child': {
                  borderRight: 'none'
                },
                '&:hover': {
                  bgcolor: 'rgba(25, 118, 210, 0.04)'
                }
              },
              '& .Mui-selected': {
                bgcolor: 'white',
                color: 'primary.main !important',
                borderBottom: '3px solid',
                borderColor: 'primary.main'
              }
            }}
          >
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <InventoryIcon fontSize="small" />
                  Products ({products.length})
                </Box>
              } 
            />
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ShoppingCartIcon fontSize="small" />
                  Shopping Cart ({cart.length})
                  {cart.length > 0 && (
                    <Box sx={{
                      bgcolor: 'error.main',
                      color: 'white',
                      fontSize: '0.75rem',
                      px: 1,
                      py: 0.25,
                      borderRadius: 1,
                      ml: 1
                    }}>
                      ${cartTotal.toFixed(2)}
                    </Box>
                  )}
                </Box>
              } 
            />
          </Tabs>

          {/* Tab Content */}
          <Box sx={{ p: 3, bgcolor: 'white' }}>
            {activeTab === 0 ? (
              <>
                {selectedProduct ? (
                  <ProductDetail 
                    product={selectedProduct} 
                    onBack={() => setSelectedProduct(null)}
                    onAddToCart={handleAddToCart}
                  />
                ) : (
                  <>
                    {filteredProducts.length === 0 ? (
                      <Box sx={{ 
                        textAlign: 'center', 
                        py: 8,
                        border: '2px dashed #e0e0e0',
                        borderRadius: 2
                      }}>
                        <InventoryIcon sx={{ fontSize: 64, color: '#e0e0e0', mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No products found
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                          {selectedCategory === 'All' 
                            ? 'Add your first product to get started'
                            : `No products found in ${selectedCategory} category`}
                        </Typography>
                        <Button
                          variant="contained"
                          startIcon={<AddIcon />}
                          onClick={() => setOpenDialog(true)}
                        >
                          Add New Product
                        </Button>
                      </Box>
                    ) : (
                      <Box>
                        <Typography variant="h6" sx={{ mb: 2, color: 'text.secondary' }}>
                          Showing {filteredProducts.length} of {products.length} products
                          {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                        </Typography>
                        <ProductList
                          products={filteredProducts}
                          onViewDetail={setSelectedProduct}
                          onUpdateQuantity={handleUpdateQuantity}
                          onAddToCart={handleAddToCart}
                        />
                      </Box>
                    )}
                  </>
                )}
              </>
            ) : (
              <Box>
                <Typography variant="h5" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ShoppingCartIcon color="primary" />
                  Your Shopping Cart
                </Typography>
                {cart.length === 0 ? (
                  <Box sx={{ 
                    textAlign: 'center', 
                    py: 8,
                    border: '2px dashed #e0e0e0',
                    borderRadius: 2
                  }}>
                    <ShoppingCartIcon sx={{ fontSize: 64, color: '#e0e0e0', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      Your cart is empty
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Add some products to get started
                    </Typography>
                    <Button
                      variant="contained"
                      onClick={() => setActiveTab(0)}
                    >
                      Browse Products
                    </Button>
                  </Box>
                ) : (
                  <>
                    {cart.map((item) => (
                      <Paper 
                        key={item.id} 
                        sx={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between',
                          mb: 2,
                          p: 2,
                          border: '1px solid #ddd',
                          borderRadius: 2,
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            boxShadow: 2,
                            borderColor: 'primary.light'
                          }
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            style={{ 
                              width: 60, 
                              height: 60, 
                              borderRadius: 1,
                              objectFit: 'cover',
                              border: '1px solid #e0e0e0'
                            }}
                          />
                          <Box>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {item.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {item.category} • ${item.price.toFixed(2)} each
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                              <Button 
                                size="small" 
                                variant="outlined"
                                onClick={() => handleUpdateCartQuantity(item.id, -1)}
                                sx={{ minWidth: 30, p: 0.5 }}
                              >
                                -
                              </Button>
                              <Typography variant="body2" sx={{ minWidth: 40, textAlign: 'center' }}>
                                {item.quantity}
                              </Typography>
                              <Button 
                                size="small" 
                                variant="outlined"
                                onClick={() => handleUpdateCartQuantity(item.id, 1)}
                                sx={{ minWidth: 30, p: 0.5 }}
                              >
                                +
                              </Button>
                            </Box>
                          </Box>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h6" color="primary" fontWeight="bold">
                            ${(item.quantity * item.price).toFixed(2)}
                          </Typography>
                          <Button 
                            size="small" 
                            color="error" 
                            onClick={() => handleRemoveFromCart(item.id)}
                            sx={{ mt: 1 }}
                          >
                            Remove
                          </Button>
                        </Box>
                      </Paper>
                    ))}
                    <Paper 
                      elevation={3}
                      sx={{ 
                        mt: 3, 
                        p: 3, 
                        borderRadius: 2,
                        bgcolor: 'primary.light',
                        color: 'white'
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="h6">
                            Cart Summary
                          </Typography>
                          <Typography variant="body2" sx={{ opacity: 0.9 }}>
                            {cart.length} items in cart
                          </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h4" fontWeight="bold">
                            ${cartTotal.toFixed(2)}
                          </Typography>
                          <Typography variant="caption">
                            Total amount
                          </Typography>
                        </Box>
                      </Box>
                      <Button 
                        variant="contained" 
                        fullWidth
                        sx={{ 
                          mt: 2,
                          bgcolor: 'white',
                          color: 'primary.main',
                          fontWeight: 'bold',
                          py: 1.5,
                          '&:hover': {
                            bgcolor: '#f5f5f5'
                          }
                        }}
                      >
                        Proceed to Checkout
                      </Button>
                    </Paper>
                  </>
                )}
              </Box>
            )}
          </Box>
        </Paper>
      </Container>

      {/* Add Product Dialog */}
      <AddProductDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onAddProduct={handleAddProduct}
      />

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          severity={snackbar.severity} 
          sx={{ 
            width: '100%',
            borderRadius: 2,
            boxShadow: 3
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default App; 