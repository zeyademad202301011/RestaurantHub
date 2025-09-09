import React from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Calendar, Users, TrendingUp, Award, Globe } from 'lucide-react';

const Press: React.FC = () => {
  const pressReleases = [
    {
      id: '1',
      title: 'RestaurantHub Raises $10M Series A Funding',
      date: '2024-01-15',
      category: 'Funding',
      summary: 'RestaurantHub secures $10M in Series A funding to expand its restaurant management platform across the United States.',
      content: 'RestaurantHub, the leading restaurant management and ordering platform, today announced it has raised $10 million in Series A funding led by FoodTech Ventures. The funding will be used to expand the platform\'s reach, enhance its technology, and support restaurant partners across the country.'
    },
    {
      id: '2',
      title: 'RestaurantHub Launches AI-Powered Menu Optimization',
      date: '2024-01-10',
      category: 'Product',
      summary: 'New AI features help restaurants optimize their menus and increase sales through data-driven insights.',
      content: 'RestaurantHub has launched its new AI-powered menu optimization tool, designed to help restaurants increase sales and improve customer satisfaction. The tool analyzes customer preferences, seasonal trends, and sales data to provide personalized recommendations for menu items and pricing.'
    },
    {
      id: '3',
      title: 'RestaurantHub Partners with 500+ Restaurants',
      date: '2024-01-05',
      category: 'Partnership',
      summary: 'Platform reaches milestone of 500+ restaurant partners across 25 cities.',
      content: 'RestaurantHub has reached a significant milestone, partnering with over 500 restaurants across 25 cities. This growth demonstrates the platform\'s commitment to supporting local restaurants and providing customers with diverse dining options.'
    }
  ];

  const mediaMentions = [
    {
      id: '1',
      source: 'TechCrunch',
      title: 'RestaurantHub is Revolutionizing Restaurant Management',
      date: '2024-01-12',
      url: '#'
    },
    {
      id: '2',
      source: 'Forbes',
      title: 'How RestaurantHub is Helping Small Restaurants Thrive',
      date: '2024-01-08',
      url: '#'
    },
    {
      id: '3',
      source: 'Restaurant Business',
      title: 'The Future of Restaurant Technology',
      date: '2024-01-03',
      url: '#'
    }
  ];

  const awards = [
    {
      id: '1',
      title: 'Best Restaurant Tech Platform 2024',
      organization: 'FoodTech Awards',
      date: '2024-01-20'
    },
    {
      id: '2',
      title: 'Innovation in Food Service',
      organization: 'Restaurant Technology Conference',
      date: '2024-01-18'
    },
    {
      id: '3',
      title: 'Startup of the Year',
      organization: 'Tech Startup Awards',
      date: '2024-01-15'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Press & Media</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest news, press releases, and media coverage about RestaurantHub.
          </p>
        </div>

        {/* Press Releases */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Latest Press Releases</h2>
          <div className="space-y-6">
            {pressReleases.map((release) => (
              <div key={release.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                        {release.category}
                      </span>
                      <span className="text-sm text-gray-500">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        {new Date(release.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{release.title}</h3>
                    <p className="text-gray-600 mb-4">{release.summary}</p>
                    <p className="text-gray-600">{release.content}</p>
                  </div>
                  <button className="mt-4 lg:mt-0 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Mentions */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Media Coverage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mediaMentions.map((mention) => (
              <div key={mention.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800">{mention.source}</span>
                  <span className="text-sm text-gray-500">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    {new Date(mention.date).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-3">{mention.title}</h3>
                <a
                  href={mention.url}
                  className="text-orange-500 hover:text-orange-600 font-medium"
                >
                  Read Article →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Awards & Recognition</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award) => (
              <div key={award.id} className="text-center">
                <Award className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{award.title}</h3>
                <p className="text-gray-600 mb-2">{award.organization}</p>
                <p className="text-sm text-gray-500">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  {new Date(award.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Media Kit */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Media Kit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <Newspaper className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Company Logo</h3>
              <p className="text-gray-600 mb-4">High-resolution logos in various formats</p>
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                Download
              </button>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <Users className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Team Photos</h3>
              <p className="text-gray-600 mb-4">Professional photos of our leadership team</p>
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                Download
              </button>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <TrendingUp className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Fact Sheet</h3>
              <p className="text-gray-600 mb-4">Key statistics and company information</p>
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Media Inquiries</h2>
          <p className="text-lg text-gray-600 mb-6">
            For press inquiries, interviews, or media kit requests, please contact our press team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors">
              Contact Press Team
            </button>
            <Link
              to="/about"
              className="border border-orange-500 text-orange-500 px-8 py-3 rounded-lg hover:bg-orange-50 transition-colors"
            >
              About RestaurantHub
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Press;



