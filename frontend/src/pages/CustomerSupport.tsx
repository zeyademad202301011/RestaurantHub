import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, MessageSquare, Phone, Mail, Search, ChevronDown, ChevronUp } from 'lucide-react';

const CustomerSupport: React.FC = () => {
  const [activeFAQ, setActiveFAQ] = useState<string | null>(null);

  const faqs = [
    {
      id: '1',
      question: 'How do I place an order?',
      answer: 'To place an order, browse our restaurant selection, choose your items, add them to your cart, and proceed to checkout. You can pay with credit card or cash on delivery.'
    },
    {
      id: '2',
      question: 'How can I track my order?',
      answer: 'Once your order is confirmed, you\'ll receive a tracking link via email and SMS. You can also track your order in real-time through your account dashboard.'
    },
    {
      id: '3',
      question: 'What if my order is incorrect or missing items?',
      answer: 'If there\'s an issue with your order, please contact our support team immediately. We\'ll work with the restaurant to resolve the issue and ensure you\'re satisfied.'
    },
    {
      id: '4',
      question: 'How do I cancel my order?',
      answer: 'You can cancel your order within 5 minutes of placing it through your account dashboard. After that, please contact our support team for assistance.'
    },
    {
      id: '5',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and cash on delivery for eligible orders.'
    },
    {
      id: '6',
      question: 'How do I make a reservation?',
      answer: 'To make a reservation, select your preferred restaurant, choose your date and time, specify the number of guests, and confirm your booking. You\'ll receive a confirmation email.'
    }
  ];

  const supportCategories = [
    {
      title: 'Ordering & Payment',
      icon: '🛒',
      description: 'Help with placing orders, payments, and order tracking',
      topics: ['Place an order', 'Payment issues', 'Order tracking', 'Cancellations']
    },
    {
      title: 'Account & Profile',
      icon: '👤',
      description: 'Account management, profile updates, and preferences',
      topics: ['Account setup', 'Profile updates', 'Password reset', 'Preferences']
    },
    {
      title: 'Restaurants & Menu',
      icon: '🍽️',
      description: 'Restaurant information, menu items, and availability',
      topics: ['Restaurant info', 'Menu items', 'Availability', 'Special requests']
    },
    {
      title: 'Reservations',
      icon: '📅',
      description: 'Table reservations, modifications, and cancellations',
      topics: ['Make reservation', 'Modify booking', 'Cancel reservation', 'Special requests']
    },
    {
      title: 'Technical Issues',
      icon: '🔧',
      description: 'Website/app problems, login issues, and technical support',
      topics: ['Website issues', 'App problems', 'Login issues', 'Performance']
    },
    {
      title: 'Refunds & Returns',
      icon: '💰',
      description: 'Refund requests, return policies, and billing issues',
      topics: ['Request refund', 'Return policy', 'Billing issues', 'Disputes']
    }
  ];

  const toggleFAQ = (id: string) => {
    setActiveFAQ(activeFAQ === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Customer Support</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help! Find answers to common questions or get in touch with our support team.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help articles, FAQs, or topics..."
              className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Support Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">How Can We Help?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{category.title}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="text-sm text-gray-600">
                      • {topic}
                    </li>
                  ))}
                </ul>
                <button className="mt-4 text-orange-500 hover:text-orange-600 font-medium">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq) => (
              <div key={faq.id} className="border-b border-gray-200 last:border-b-0">
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full py-4 text-left flex items-center justify-between hover:text-orange-500 transition-colors"
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  {activeFAQ === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                {activeFAQ === faq.id && (
                  <div className="pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Phone className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Phone Support</h3>
            <p className="text-gray-600 mb-4">Speak with our support team</p>
            <p className="text-lg font-semibold text-orange-500">1-800-REST-HUB</p>
            <p className="text-sm text-gray-500">Mon-Fri: 8AM-8PM EST</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <MessageSquare className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Live Chat</h3>
            <p className="text-gray-600 mb-4">Get instant help online</p>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
              Start Chat
            </button>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Mail className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Email Support</h3>
            <p className="text-gray-600 mb-4">Send us a detailed message</p>
            <p className="text-lg font-semibold text-orange-500">support@restauranthub.com</p>
            <p className="text-sm text-gray-500">Response within 24 hours</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Still Need Help?</h2>
          <div className="max-w-2xl mx-auto">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option>Select a topic</option>
                  <option>Ordering & Payment</option>
                  <option>Account & Profile</option>
                  <option>Restaurants & Menu</option>
                  <option>Reservations</option>
                  <option>Technical Issues</option>
                  <option>Refunds & Returns</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Please describe your issue in detail..."
                />
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Additional Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/help/ordering-guide"
              className="text-center p-6 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors"
            >
              <HelpCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">Ordering Guide</h3>
              <p className="text-sm text-gray-600">Step-by-step instructions</p>
            </Link>
            <Link
              to="/help/troubleshooting"
              className="text-center p-6 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors"
            >
              <HelpCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">Troubleshooting</h3>
              <p className="text-sm text-gray-600">Common issues and solutions</p>
            </Link>
            <Link
              to="/help/restaurant-partners"
              className="text-center p-6 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors"
            >
              <HelpCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">For Restaurants</h3>
              <p className="text-sm text-gray-600">Partner resources and support</p>
            </Link>
            <Link
              to="/help/contact"
              className="text-center p-6 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors"
            >
              <HelpCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">Contact Us</h3>
              <p className="text-sm text-gray-600">All contact information</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerSupport;



