import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Calendar, MapPin, Star } from 'lucide-react';

const Home: React.FC = () => {
  // Mock data for featured restaurants
  const featuredRestaurants = [
    {
      id: '1',
      name: 'Taste of Italy',
      cuisine: 'Italian',
      rating: 4.8,
      deliveryTime: '25-35 min',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      address: '123 Main St, Downtown'
    },
    {
      id: '2',
      name: 'Sushi Master',
      cuisine: 'Japanese',
      rating: 4.9,
      deliveryTime: '20-30 min',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
      address: '456 Oak Ave, Midtown'
    },
    {
      id: '3',
      name: 'Burger Haven',
      cuisine: 'American',
      rating: 4.6,
      deliveryTime: '15-25 min',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
      address: '789 Pine Rd, Uptown'
    }
  ];

  const quickActions = [
    {
      title: 'Order Food',
      description: 'Browse menus and place orders',
              icon: <Utensils className="text-3xl text-orange-500" />,
      link: '/restaurants',
      color: 'bg-orange-50 hover:bg-orange-100'
    },
    {
      title: 'Make Reservation',
      description: 'Book a table at your favorite restaurant',
              icon: <Calendar className="text-3xl text-red-500" />,
      link: '/reservations',
      color: 'bg-red-50 hover:bg-red-100'
    },
    {
      title: 'Find Restaurants',
      description: 'Discover new places near you',
              icon: <MapPin className="text-3xl text-green-500" />,
      link: '/restaurants',
      color: 'bg-green-50 hover:bg-green-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Delicious Food Delivered to Your Door
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Order from the best restaurants in town or make a reservation for a memorable dining experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/restaurants"
                className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Order Now
              </Link>
              <Link
                to="/reservations"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors"
              >
                Book a Table
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            What would you like to do?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className={`${action.color} p-8 rounded-xl text-center transition-all duration-300 transform hover:scale-105`}
              >
                <div className="mb-4">{action.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {action.title}
                </h3>
                <p className="text-gray-600">{action.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Featured Restaurants
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">
                    {restaurant.name}
                  </h3>
                  <p className="text-gray-600 mb-3">{restaurant.cuisine}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Star className="text-yellow-400 mr-1" />
                      <span className="font-semibold">{restaurant.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {restaurant.deliveryTime}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{restaurant.address}</p>
                  <div className="flex gap-2">
                    <Link
                      to={`/restaurants/${restaurant.id}`}
                      className="flex-1 bg-orange-500 text-white py-2 px-4 rounded-lg text-center hover:bg-orange-600 transition-colors"
                    >
                      View Menu
                    </Link>
                    <Link
                      to={`/reservations?restaurant=${restaurant.id}`}
                      className="flex-1 border border-orange-500 text-orange-500 py-2 px-4 rounded-lg text-center hover:bg-orange-50 transition-colors"
                    >
                      Reserve
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/restaurants"
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              View All Restaurants
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Choose RestaurantHub?
          </h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="text-2xl text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
              <p className="text-gray-600">
                Choose from hundreds of restaurants and cuisines
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-2xl text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Reservations</h3>
              <p className="text-gray-600">
                Book tables instantly with real-time availability
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-2xl text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your food delivered in 30 minutes or less
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Top Quality</h3>
              <p className="text-gray-600">
                Only the best restaurants partner with us
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

