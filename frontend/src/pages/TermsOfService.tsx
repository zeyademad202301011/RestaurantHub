import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, Users, Shield } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            These terms govern your use of RestaurantHub's platform and services.
          </p>
          <p className="text-sm text-gray-500 mt-4">Last updated: January 15, 2024</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Acceptance of Terms */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Acceptance of Terms</h2>
            <p className="text-gray-600 mb-4">
              By accessing or using RestaurantHub's website, mobile application, or services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </div>

          {/* Services Description */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Description of Services</h2>
            <p className="text-gray-600 mb-4">
              RestaurantHub provides a platform that connects customers with restaurants for:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Online food ordering and delivery</li>
              <li>Table reservations and booking management</li>
              <li>Restaurant discovery and reviews</li>
              <li>Payment processing and order tracking</li>
              <li>Customer support and communication</li>
            </ul>
          </div>

          {/* User Accounts */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">User Accounts</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Account Creation</h3>
                <p className="text-gray-600">You must create an account to use certain features. You are responsible for maintaining the confidentiality of your account credentials.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Account Responsibilities</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Provide accurate and complete information</li>
                  <li>Keep your account secure and confidential</li>
                  <li>Notify us immediately of any unauthorized use</li>
                  <li>You are responsible for all activities under your account</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Ordering and Payment */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Ordering and Payment</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Order Placement</h3>
                <p className="text-gray-600">Orders are requests to purchase and are subject to acceptance by the restaurant. We do not guarantee order availability or delivery times.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Payment Terms</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>All prices are subject to change without notice</li>
                  <li>Payment is processed at the time of order placement</li>
                  <li>Additional fees may apply (delivery, service charges, taxes)</li>
                  <li>Refunds are processed according to our refund policy</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Prohibited Activities */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Prohibited Activities</h2>
            <p className="text-gray-600 mb-4">You agree not to:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Use our services for any illegal or unauthorized purpose</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on the rights of others</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt our services</li>
              <li>Use automated systems to access our services</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Provide false or misleading information</li>
            </ul>
          </div>

          {/* Intellectual Property */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Intellectual Property</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Our Rights</h3>
                <p className="text-gray-600">RestaurantHub owns all rights, title, and interest in our platform, including trademarks, copyrights, and other intellectual property.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Your Content</h3>
                <p className="text-gray-600">You retain ownership of content you submit, but grant us a license to use it in connection with our services.</p>
              </div>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              To the maximum extent permitted by law, RestaurantHub shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Loss of profits, data, or business opportunities</li>
              <li>Damages resulting from food quality or safety issues</li>
              <li>Delivery delays or order cancellations</li>
              <li>Service interruptions or technical issues</li>
              <li>Third-party actions or content</li>
            </ul>
          </div>

          {/* Termination */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Termination</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Your Right to Terminate</h3>
                <p className="text-gray-600">You may terminate your account at any time by contacting us or using the account deletion feature.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Our Right to Terminate</h3>
                <p className="text-gray-600">We may terminate or suspend your account if you violate these terms or for any other reason at our discretion.</p>
              </div>
            </div>
          </div>

          {/* Changes to Terms */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Changes to Terms</h2>
            <p className="text-gray-600 mb-4">
              We may update these terms from time to time. We will notify you of any material changes by posting the new terms on our platform. Your continued use of our services after such changes constitutes acceptance of the new terms.
            </p>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
            <p className="text-gray-600 mb-4">
              If you have questions about these Terms of Service, please contact us:
            </p>
            <div className="space-y-2 text-gray-600">
              <p><strong>Email:</strong> legal@restauranthub.com</p>
              <p><strong>Phone:</strong> 1-800-REST-HUB</p>
              <p><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;



