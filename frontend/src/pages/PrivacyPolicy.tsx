import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, FileText, Calendar, Users, TrendingUp, BarChart3 } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-gray-500 mt-4">Last updated: January 15, 2024</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Information We Collect */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Information We Collect</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Personal Information</h3>
                <p className="text-gray-600 mb-3">
                  We collect information you provide directly to us, such as when you create an account, place an order, or contact us:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Name, email address, and phone number</li>
                  <li>Delivery address and billing information</li>
                  <li>Payment method information</li>
                  <li>Order history and preferences</li>
                  <li>Communication preferences</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Automatically Collected Information</h3>
                <p className="text-gray-600 mb-3">
                  When you use our services, we automatically collect certain information:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Device information (IP address, browser type, operating system)</li>
                  <li>Usage data (pages visited, time spent, features used)</li>
                  <li>Location information (with your consent)</li>
                  <li>Cookies and similar technologies</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">How We Use Your Information</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <Shield className="w-6 h-6 text-orange-500 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Provide Our Services</h3>
                  <p className="text-gray-600">Process orders, manage reservations, and provide customer support</p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-6 h-6 text-orange-500 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Personalize Your Experience</h3>
                  <p className="text-gray-600">Recommend restaurants, customize content, and improve our services</p>
                </div>
              </div>
              <div className="flex items-start">
                <TrendingUp className="w-6 h-6 text-orange-500 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Improve Our Platform</h3>
                  <p className="text-gray-600">Analyze usage patterns, develop new features, and enhance performance</p>
                </div>
              </div>
              <div className="flex items-start">
                <BarChart3 className="w-6 h-6 text-orange-500 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Marketing and Communications</h3>
                  <p className="text-gray-600">Send promotional offers, updates, and relevant information (with your consent)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Information Sharing */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Information Sharing</h2>
            <p className="text-gray-600 mb-4">
              We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li><strong>Restaurant Partners:</strong> To fulfill your orders and reservations</li>
              <li><strong>Service Providers:</strong> To process payments, deliver orders, and provide technical support</li>
              <li><strong>Legal Requirements:</strong> To comply with laws, regulations, or legal processes</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information</li>
            </ul>
          </div>

          {/* Data Security */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Data Security</h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate technical and organizational measures to protect your personal information:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Technical Safeguards</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Secure authentication and authorization</li>
                  <li>Regular security assessments and updates</li>
                  <li>Firewall and intrusion detection systems</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Organizational Measures</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Employee training on data protection</li>
                  <li>Access controls and monitoring</li>
                  <li>Incident response procedures</li>
                  <li>Regular privacy audits</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Your Rights */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Rights and Choices</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Access and Update</h3>
                <p className="text-gray-600">You can access and update your personal information through your account settings.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Opt-Out</h3>
                <p className="text-gray-600">You can opt out of marketing communications at any time by updating your preferences.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Data Portability</h3>
                <p className="text-gray-600">You can request a copy of your personal information in a portable format.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Deletion</h3>
                <p className="text-gray-600">You can request deletion of your personal information, subject to legal requirements.</p>
              </div>
            </div>
          </div>

          {/* Cookies */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Cookies and Tracking</h2>
            <p className="text-gray-600 mb-4">
              We use cookies and similar technologies to enhance your experience and analyze usage:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Essential Cookies</h3>
                <p className="text-sm text-gray-600">Required for basic functionality and security</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Analytics Cookies</h3>
                <p className="text-sm text-gray-600">Help us understand how you use our platform</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Marketing Cookies</h3>
                <p className="text-sm text-gray-600">Used for personalized advertising and promotions</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have questions about this Privacy Policy or our data practices, please contact us:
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

export default PrivacyPolicy;



