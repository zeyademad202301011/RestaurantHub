import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, User, Tag, Heart, TrendingUp } from 'lucide-react';

const Blog: React.FC = () => {
  const blogPosts = [
    {
      id: '1',
      title: 'The Future of Restaurant Technology: AI and Automation',
      excerpt: 'Discover how artificial intelligence and automation are transforming the restaurant industry, from order management to customer service.',
      author: 'Sarah Johnson',
      date: '2024-01-20',
      category: 'Technology',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      featured: true
    },
    {
      id: '2',
      title: '10 Tips for Restaurant Owners to Increase Online Orders',
      excerpt: 'Learn proven strategies to boost your restaurant\'s online ordering revenue and improve customer satisfaction.',
      author: 'Mike Chen',
      date: '2024-01-18',
      category: 'Business',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
      featured: false
    },
    {
      id: '3',
      title: 'Sustainable Practices in the Restaurant Industry',
      excerpt: 'Explore eco-friendly initiatives and sustainable practices that restaurants can adopt to reduce their environmental impact.',
      author: 'Lisa Rodriguez',
      date: '2024-01-15',
      category: 'Sustainability',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
      featured: false
    },
    {
      id: '4',
      title: 'Building Customer Loyalty Through Digital Engagement',
      excerpt: 'How restaurants can leverage digital tools and loyalty programs to build stronger relationships with their customers.',
      author: 'David Kim',
      date: '2024-01-12',
      category: 'Marketing',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      featured: false
    },
    {
      id: '5',
      title: 'Menu Engineering: The Science Behind Profitable Menus',
      excerpt: 'Understand the psychology and data-driven approaches to designing menus that maximize profitability and customer satisfaction.',
      author: 'Emma Wilson',
      date: '2024-01-10',
      category: 'Business',
      readTime: '9 min read',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
      featured: false
    },
    {
      id: '6',
      title: 'The Rise of Ghost Kitchens: A New Era for Restaurants',
      excerpt: 'Explore the growing trend of ghost kitchens and how they\'re reshaping the restaurant industry landscape.',
      author: 'Alex Thompson',
      date: '2024-01-08',
      category: 'Industry Trends',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
      featured: false
    }
  ];

  const categories = ['All', 'Technology', 'Business', 'Marketing', 'Sustainability', 'Industry Trends'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">RestaurantHub Blog</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Insights, tips, and stories from the restaurant industry. Stay updated with the latest trends and best practices.
          </p>
        </div>

        {/* Featured Post */}
        {blogPosts.filter(post => post.featured).map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:w-1/2 p-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{post.title}</h2>
                <p className="text-gray-600 mb-6">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </span>
                    <span className="flex items-center">
                      <BookOpen className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Categories Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === 'All'
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {blogPosts.filter(post => !post.featured).map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">
                    <Calendar className="w-3 h-3 inline mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {post.author}
                    </span>
                    <span className="flex items-center">
                      <BookOpen className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  <button className="text-orange-500 hover:text-orange-600 text-sm font-medium">
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Stay Updated</h2>
            <p className="text-lg text-gray-600 mb-6">
              Get the latest restaurant industry insights and tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Popular Topics */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Popular Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <TrendingUp className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-800">Industry Trends</h3>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <Heart className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-800">Customer Experience</h3>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <Tag className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-800">Marketing</h3>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <BookOpen className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-800">Best Practices</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;



