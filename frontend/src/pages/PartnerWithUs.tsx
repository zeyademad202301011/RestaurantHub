import React from 'react';
import { Link } from 'react-router-dom';
import { Users, TrendingUp, Award, CheckCircle, ArrowRight } from 'lucide-react';

const PartnerWithUs: React.FC = () => {
  const benefits = [
    {
      icon: '📈',
      title: 'Increase Revenue',
      description: 'Boost your sales with online ordering and delivery services'
    },
    {
      icon: '👥',
      title: 'Reach More Customers',
      description: 'Access thousands of potential customers in your area'
    },
    {
      icon: '⚡',
      title: 'Easy Management',
      description: 'Simple tools to manage orders, menus, and customer data'
    },
    {
      icon: '📊',
      title: 'Analytics & Insights',
      description: 'Detailed reports to understand your business performance'
    },
    {
      icon: '🎯',
      title: 'Marketing Support',
      description: 'Promotional tools and campaigns to attract customers'
    },
    {
      icon: '🛡️',
      title: 'Reliable Support',
      description: '24/7 customer support and technical assistance'
    }
  ];

  const successStories = [
    {
      restaurant: 'Taste of Italy',
      owner: 'Marco Rossi',
      story: 'Since partnering with RestaurantHub, our online orders have increased by 300% and we\'ve reached customers we never had before.',
      growth: '+300%',
      metric: 'Online Orders'
    },
    {
      restaurant: 'Sushi Master',
      owner: 'Yuki Tanaka',
      story: 'The analytics tools helped us optimize our menu and pricing, resulting in a 40% increase in average order value.',
      growth: '+40%',
      metric: 'Order Value'
    },
    {
      restaurant: 'Burger Haven',
      owner: 'Mike Johnson',
      story: 'The marketing campaigns and customer insights have been game-changing for our business growth.',
      growth: '+200%',
      metric: 'Revenue'
    }
  ];

  const requirements = [
    'Valid business license and permits',
    'Food safety certification',
    'High-quality food photos',
    'Reliable internet connection',
    'Commitment to customer service',
    'Ability to handle increased order volume'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Partner With Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of successful restaurants and grow your business with RestaurantHub's comprehensive platform.
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-lg shadow-lg p-8 mb-12 text-white">
          <div className="text-center">
            <Users className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Grow Your Restaurant Business</h2>
            <p className="text-xl mb-6 max-w-2xl mx-auto">
              Partner with RestaurantHub to reach more customers, increase sales, and streamline your operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Started Today
              </button>
              <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Why Partner With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{story.restaurant}</h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-orange-500">{story.growth}</div>
                    <div className="text-sm text-gray-500">{story.metric}</div>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">"{story.story}"</p>
                <p className="text-sm text-gray-500">- {story.owner}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Apply</h3>
              <p className="text-gray-600">Submit your application and restaurant information</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Onboard</h3>
              <p className="text-gray-600">Complete setup with our support team</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Launch</h3>
              <p className="text-gray-600">Go live and start receiving orders</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Grow</h3>
              <p className="text-gray-600">Scale your business with our tools</p>
            </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Requirements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">What You Need</h3>
              <ul className="space-y-3">
                {requirements.map((requirement, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">What We Provide</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Free onboarding and training</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Marketing and promotional support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">24/7 customer support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Analytics and business insights</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Order management tools</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Menu optimization features</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-gray-600 mb-6">
            Join thousands of successful restaurants and start growing your business today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center">
              Apply Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            <Link
              to="/restaurant-dashboard"
              className="border border-orange-500 text-orange-500 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
            >
              View Dashboard Demo
            </Link>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Questions?</h3>
          <p className="text-gray-600 mb-4">
            Our partnership team is here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
              Contact Partnership Team
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              Schedule a Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerWithUs;
