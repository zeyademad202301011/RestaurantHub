import React from 'react';
import { Link } from 'react-router-dom';
import { Cookie, Shield, FileText } from 'lucide-react';

const CookiePolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Cookie Policy</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how we use cookies and similar technologies to enhance your experience on RestaurantHub.
          </p>
          <p className="text-sm text-gray-500 mt-4">Last updated: January 15, 2024</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* What Are Cookies */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">What Are Cookies?</h2>
            <p className="text-gray-600 mb-4">
              Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and analyzing how you use our platform.
            </p>
          </div>

          {/* Types of Cookies */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Types of Cookies We Use</h2>
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Essential Cookies</h3>
                <p className="text-gray-600 mb-3">These cookies are necessary for the website to function properly and cannot be disabled.</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Authentication and security</li>
                  <li>Shopping cart functionality</li>
                  <li>Basic website features</li>
                  <li>Session management</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Analytics Cookies</h3>
                <p className="text-gray-600 mb-3">These cookies help us understand how visitors interact with our website.</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Page views and navigation patterns</li>
                  <li>Performance monitoring</li>
                  <li>Error tracking</li>
                  <li>User behavior analysis</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Marketing Cookies</h3>
                <p className="text-gray-600 mb-3">These cookies are used to deliver relevant advertisements and track marketing campaign performance.</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Personalized advertising</li>
                  <li>Campaign effectiveness</li>
                  <li>Retargeting</li>
                  <li>Social media integration</li>
                </ul>
              </div>
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Preference Cookies</h3>
                <p className="text-gray-600 mb-3">These cookies remember your choices and preferences to provide a personalized experience.</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Language preferences</li>
                  <li>Location settings</li>
                  <li>Display preferences</li>
                  <li>Search history</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Third-Party Cookies */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Third-Party Cookies</h2>
            <p className="text-gray-600 mb-4">
              We may use third-party services that also place cookies on your device:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Google Analytics</h3>
                <p className="text-sm text-gray-600">Website analytics and performance tracking</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Payment Processors</h3>
                <p className="text-sm text-gray-600">Secure payment processing and fraud prevention</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Social Media</h3>
                <p className="text-sm text-gray-600">Social sharing and integration features</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Advertising Networks</h3>
                <p className="text-sm text-gray-600">Relevant advertising and marketing campaigns</p>
              </div>
            </div>
          </div>

          {/* Cookie Management */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Managing Your Cookie Preferences</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Browser Settings</h3>
                <p className="text-gray-600 mb-3">You can control cookies through your browser settings:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Block all cookies</li>
                  <li>Allow cookies from specific sites</li>
                  <li>Delete existing cookies</li>
                  <li>Set cookie expiration times</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Cookie Consent</h3>
                <p className="text-gray-600">When you first visit our website, you'll see a cookie consent banner where you can choose which types of cookies to accept.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Opt-Out Options</h3>
                <p className="text-gray-600">You can opt out of certain types of cookies, particularly marketing and analytics cookies, through our cookie preferences center.</p>
              </div>
            </div>
          </div>

          {/* Impact of Disabling Cookies */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Impact of Disabling Cookies</h2>
            <p className="text-gray-600 mb-4">
              While you can disable cookies, doing so may affect your experience:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Essential Cookies</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Website may not function properly</li>
                  <li>Cannot place orders or make reservations</li>
                  <li>Login and security features may be affected</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Optional Cookies</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Less personalized experience</li>
                  <li>May see irrelevant advertisements</li>
                  <li>Preferences won't be remembered</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Updates to Policy */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Updates to This Policy</h2>
            <p className="text-gray-600 mb-4">
              We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on our website.
            </p>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have questions about our use of cookies or this Cookie Policy, please contact us:
            </p>
            <div className="space-y-2 text-gray-600">
              <p><strong>Email:</strong> privacy@restauranthub.com</p>
              <p><strong>Phone:</strong> 1-800-REST-HUB</p>
              <p><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;



