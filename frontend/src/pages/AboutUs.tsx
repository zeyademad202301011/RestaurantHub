import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Award, Newspaper, BookOpen, Heart, Globe, Shield } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About RestaurantHub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connecting food lovers with the best restaurants in their area through technology and innovation.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="text-center mb-8">
            <Heart className="w-16 h-16 text-orange-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              To revolutionize the dining experience by creating seamless connections between customers and restaurants, 
              making great food accessible to everyone.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Users className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">50,000+</h3>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Globe className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">500+</h3>
            <p className="text-gray-600">Partner Restaurants</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Shield className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">25+</h3>
            <p className="text-gray-600">Cities Served</p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">How It All Started</h3>
              <p className="text-gray-600 mb-4">
                RestaurantHub was founded in 2020 by a group of food enthusiasts who believed that finding great 
                restaurants shouldn't be complicated. What started as a simple idea has grown into a comprehensive 
                platform that serves thousands of customers and restaurants daily.
              </p>
              <p className="text-gray-600">
                Our team is passionate about food, technology, and creating meaningful connections between 
                people and the restaurants they love.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Values</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <Heart className="w-5 h-5 text-orange-500 mr-3" />
                  <span>Passion for great food and service</span>
                </li>
                <li className="flex items-center">
                  <Shield className="w-5 h-5 text-orange-500 mr-3" />
                  <span>Trust and reliability in everything we do</span>
                </li>
                <li className="flex items-center">
                  <Globe className="w-5 h-5 text-orange-500 mr-3" />
                  <span>Innovation and continuous improvement</span>
                </li>
                <li className="flex items-center">
                  <Users className="w-5 h-5 text-orange-500 mr-3" />
                  <span>Community and connection</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-12 h-12 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Sarah Johnson</h3>
              <p className="text-gray-600">CEO & Founder</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-12 h-12 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Mike Chen</h3>
              <p className="text-gray-600">CTO & Co-founder</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-12 h-12 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Lisa Rodriguez</h3>
              <p className="text-gray-600">Head of Operations</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Join Our Journey</h2>
          <p className="text-lg text-gray-600 mb-6">
            Whether you're a customer looking for great food or a restaurant wanting to grow, 
            we'd love to have you on board.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/restaurants"
              className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Explore Restaurants
            </Link>
            <Link
              to="/partner"
              className="border border-orange-500 text-orange-500 px-8 py-3 rounded-lg hover:bg-orange-50 transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;



