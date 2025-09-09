import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, MapPin, Phone, Globe, Heart, ShoppingCart, Search, Plus, Minus } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { apiClient } from '@/lib/api';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isAvailable: boolean;
  preparationTime: string;
  allergens: string[];
  customization: {
    name: string;
    options: string[];
    price: number;
  }[];
}

interface MenuCategory {
  id: string;
  name: string;
  description: string;
}

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
  address: string;
  phone: string;
  website: string;
  hours: string;
  description: string;
}

const Menu: React.FC = () => {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [showRestaurantSelector, setShowRestaurantSelector] = useState(false);
  
  // Use cart store
  const { 
    items: cartItems, 
    addItem, 
    removeItem, 
    updateQuantity, 
    getTotalItems, 
    getTotalPrice,
    setRestaurant: setCartRestaurant 
  } = useCartStore();

  // If no restaurantId is provided, redirect to restaurants page
  useEffect(() => {
    if (!restaurantId) {
      // Redirect to restaurants page if no restaurant ID is provided
      window.location.href = '/restaurants';
      return;
    }
    
    // Fetch real restaurant and menu data
    const fetchRestaurantData = async () => {
      try {
        // Fetch restaurant details
        const restaurantResponse = await apiClient.getRestaurant(restaurantId);
        if (restaurantResponse.success) {
          const restaurantData = restaurantResponse.data;
          setRestaurant({
            id: restaurantData._id || restaurantData.id,
            name: restaurantData.name,
            cuisine: restaurantData.cuisine_type || 'American',
            rating: restaurantData.rating || 4.5,
            deliveryTime: '25-35 min',
            image: restaurantData.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
            address: restaurantData.address?.street || '123 Main St',
            phone: restaurantData.contact?.phone || '(555) 123-4567',
            website: restaurantData.contact?.website || 'www.restaurant.com',
            hours: 'Mon-Sun: 11:00 AM - 10:00 PM',
            description: restaurantData.description || 'Delicious food in a great atmosphere.'
          });
        }

        // Fetch menu items
        const menuResponse = await apiClient.getMenuItems(restaurantId);
        if (menuResponse.success) {
          const menuItemsData = menuResponse.data.map((item: any) => ({
            id: item._id || item.id,
            name: item.name,
            description: item.description,
            price: parseFloat(item.price),
            image: item.image || 'https://images.unsplash.com/photo-1572445271230-a78b5944a659?w=300',
            category: item.category_id || '1',
            isAvailable: item.is_available !== false,
            preparationTime: `${item.preparation_time || 15} min`,
            allergens: item.allergens || [],
            customization: item.customization || []
          }));
          setMenuItems(menuItemsData);
        }

        // Set default categories
        setCategories([
          { id: '1', name: 'Appetizers', description: 'Start your meal with our delicious appetizers' },
          { id: '2', name: 'Main Dishes', description: 'Our signature main dishes' },
          { id: '3', name: 'Desserts', description: 'Sweet endings to your meal' },
          { id: '4', name: 'Beverages', description: 'Refreshing drinks' }
        ]);
      } catch (error) {
        console.error('Error fetching restaurant data:', error);
      }
    };

    fetchRestaurantData();
  }, [restaurantId]);

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: MenuItem) => {
    if (restaurant) {
      setCartRestaurant(restaurant.id, restaurant.name);
    }
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      restaurantId: restaurant?.id || '',
      restaurantName: restaurant?.name || '',
      image: item.image,
      description: item.description
    });
  };

  const removeFromCart = (itemId: string) => {
    const currentQuantity = cartItems.find(item => item.id === itemId)?.quantity || 0;
    if (currentQuantity > 1) {
      updateQuantity(itemId, currentQuantity - 1);
    } else {
      removeItem(itemId);
    }
  };

  if (showRestaurantSelector) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-gray-400 text-6xl mb-4">🍽️</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Select a Restaurant</h1>
            <p className="text-gray-600 mb-8">Choose a restaurant to view their menu</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Link
                to="/restaurants/1"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300"
                  alt="Taste of Italy"
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold text-gray-800 mb-2">Taste of Italy</h3>
                <p className="text-gray-600 text-sm">Authentic Italian cuisine</p>
              </Link>
              
              <Link
                to="/restaurants/2"
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <img
                  src="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300"
                  alt="Sushi Master"
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold text-gray-800 mb-2">Sushi Master</h3>
                <p className="text-gray-600 text-sm">Fresh Japanese sushi</p>
              </Link>
            </div>
            
            <Link
              to="/restaurants"
              className="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              View All Restaurants
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400 text-6xl mb-4">🍽️</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Restaurant not found</h3>
          <Link to="/restaurants" className="text-orange-500 hover:text-orange-600">
            Back to Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full lg:w-64 h-48 lg:h-48 object-cover rounded-lg"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400';
              }}
            />
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{restaurant.name}</h1>
                  <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Star className="text-yellow-400 mr-1" />
                      <span className="font-semibold">{restaurant.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1" />
                      {restaurant.deliveryTime}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-2 rounded-full ${
                    isFavorite ? 'text-red-500' : 'text-gray-400'
                  } hover:text-red-500 transition-colors`}
                >
                  <Heart className="text-xl" />
                </button>
              </div>
              
              <p className="text-gray-600 mb-4">{restaurant.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center">
                  <MapPin className="text-gray-400 mr-2" />
                  {restaurant.address}
                </div>
                <div className="flex items-center">
                  <Phone className="text-gray-400 mr-2" />
                  {restaurant.phone}
                </div>
                <div className="flex items-center">
                  <Globe className="text-gray-400 mr-2" />
                  {restaurant.hours}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Menu Section */}
          <div className="flex-1">
            {/* Search and Categories */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search menu items..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Items
                </button>
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Items */}
            <div className="space-y-6">
              {filteredItems.map(item => (
                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full md:w-48 h-48 md:h-32 object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400';
                      }}
                    />
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
                        <span className="text-xl font-bold text-orange-600">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>Prep: {item.preparationTime}</span>
                          {item.allergens.length > 0 && (
                            <span>Allergens: {item.allergens.join(', ')}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            disabled={!cartItems.find(cartItem => cartItem.id === item.id)}
                            className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50"
                          >
                            -
                          </button>
                          <span className="w-8 text-center">{cartItems.find(cartItem => cartItem.id === item.id)?.quantity || 0}</span>
                          <button
                            onClick={() => addToCart(item)}
                            disabled={!item.isAvailable}
                            className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 disabled:opacity-50"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {!item.isAvailable && (
                        <div className="text-red-500 text-sm font-medium">
                          Currently unavailable
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {filteredItems.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">🍕</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No items found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search or category filter
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Cart Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Order</h3>
              
              {getTotalItems() === 0 ? (
                <div className="text-center py-8">
                  <div className="text-gray-400 text-4xl mb-4">🛒</div>
                  <p className="text-gray-600">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cartItems.map((cartItem) => (
                      <div key={cartItem.id} className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800">{cartItem.name}</h4>
                          <p className="text-sm text-gray-500">Qty: {cartItem.quantity}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeFromCart(cartItem.id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-semibold text-gray-800">
                            ${(cartItem.price * cartItem.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4 mb-6">
                    <div className="flex items-center justify-between text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-orange-600">${getTotalPrice().toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <Link
                    to="/checkout"
                    className="w-full bg-orange-500 text-white py-3 px-4 rounded-lg text-center font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Proceed to Checkout
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;

