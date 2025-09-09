import React from 'react';
import { Link } from 'react-router-dom';
import { Accessibility as AccessibilityIcon, Eye, Ear, Hand, Brain, Heart } from 'lucide-react';

const AccessibilityPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Accessibility Statement</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            RestaurantHub is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
          </p>
          <p className="text-sm text-gray-500 mt-4">Last updated: January 15, 2024</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Commitment */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Commitment</h2>
            <p className="text-gray-600 mb-4">
              RestaurantHub believes that digital accessibility is a fundamental human right. We are committed to making our website and mobile application accessible to all users, including those with disabilities. Our goal is to provide an inclusive experience that allows everyone to order food, make reservations, and enjoy our services independently.
            </p>
          </div>

          {/* Standards Compliance */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Standards Compliance</h2>
            <p className="text-gray-600 mb-4">
              We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. These guidelines explain how to make web content more accessible for people with disabilities and more user-friendly for everyone.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">WCAG 2.1 Level AA</h3>
                <p className="text-sm text-gray-600">Our primary accessibility standard</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Section 508</h3>
                <p className="text-sm text-gray-600">Federal accessibility requirements</p>
              </div>
            </div>
          </div>

          {/* Accessibility Features */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Accessibility Features</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <Eye className="w-8 h-8 text-orange-500 mr-4 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Visual Accessibility</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>High contrast color schemes</li>
                    <li>Resizable text and zoom functionality</li>
                    <li>Clear typography and spacing</li>
                    <li>Alternative text for images</li>
                    <li>Keyboard navigation support</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start">
                <Ear className="w-8 h-8 text-orange-500 mr-4 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Auditory Accessibility</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Screen reader compatibility</li>
                    <li>Audio descriptions for videos</li>
                    <li>Text alternatives for audio content</li>
                    <li>Volume controls and audio options</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start">
                <Hand className="w-8 h-8 text-orange-500 mr-4 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Motor Accessibility</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Keyboard-only navigation</li>
                    <li>Voice control compatibility</li>
                    <li>Large click targets</li>
                    <li>Customizable timeouts</li>
                    <li>Error prevention features</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start">
                <Brain className="w-8 h-8 text-orange-500 mr-4 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Cognitive Accessibility</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Clear and simple language</li>
                    <li>Consistent navigation patterns</li>
                    <li>Error messages and help text</li>
                    <li>Logical content structure</li>
                    <li>Reduced distractions and animations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Assistive Technologies */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Assistive Technology Support</h2>
            <p className="text-gray-600 mb-4">
              Our platform is designed to work with various assistive technologies:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Screen Readers</h3>
                <p className="text-sm text-gray-600">Compatible with JAWS, NVDA, VoiceOver, and TalkBack</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Voice Control</h3>
                <p className="text-sm text-gray-600">Works with Dragon NaturallySpeaking and built-in voice assistants</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Switch Navigation</h3>
                <p className="text-sm text-gray-600">Supports switch devices and alternative input methods</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Magnification</h3>
                <p className="text-sm text-gray-600">Compatible with screen magnification software</p>
              </div>
            </div>
          </div>

          {/* Known Issues */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Known Issues and Limitations</h2>
            <p className="text-gray-600 mb-4">
              While we strive for full accessibility, we acknowledge that some areas may have limitations:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Some third-party content may not be fully accessible</li>
              <li>Certain interactive elements may require additional testing</li>
              <li>Mobile app accessibility features are continuously being improved</li>
              <li>Some older browser versions may have limited support</li>
            </ul>
            <p className="text-gray-600 mt-4">
              We are actively working to address these issues and improve accessibility across all platforms.
            </p>
          </div>

          {/* Feedback and Support */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Feedback and Support</h2>
            <p className="text-gray-600 mb-4">
              We welcome your feedback on the accessibility of RestaurantHub. If you experience accessibility barriers or have suggestions for improvement, please contact us:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Contact Methods</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>Email: accessibility@restauranthub.com</li>
                  <li>Phone: 1-800-REST-HUB</li>
                  <li>Online form: Accessibility Feedback</li>
                  <li>Support chat: Available 24/7</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Response Time</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>Email: Within 48 hours</li>
                  <li>Phone: Immediate during business hours</li>
                  <li>Chat: Real-time support</li>
                  <li>Issues: Prioritized based on impact</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Continuous Improvement */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Continuous Improvement</h2>
            <p className="text-gray-600 mb-4">
              Accessibility is an ongoing commitment. We regularly:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 border border-gray-200 rounded-lg">
                <Heart className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-800 mb-2">Test</h3>
                <p className="text-sm text-gray-600">Regular accessibility audits and testing</p>
              </div>
              <div className="text-center p-4 border border-gray-200 rounded-lg">
                <AccessibilityIcon className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-800 mb-2">Train</h3>
                <p className="text-sm text-gray-600">Staff training on accessibility best practices</p>
              </div>
              <div className="text-center p-4 border border-gray-200 rounded-lg">
                <Eye className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-800 mb-2">Update</h3>
                <p className="text-sm text-gray-600">Continuous platform improvements</p>
              </div>
            </div>
          </div>

          {/* Additional Resources */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Additional Resources</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Accessibility Tools</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Browser accessibility extensions</li>
                  <li>Screen reader software recommendations</li>
                  <li>Accessibility testing tools</li>
                  <li>Mobile accessibility features</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Help and Support</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Accessibility user guide</li>
                  <li>Video tutorials with captions</li>
                  <li>Frequently asked questions</li>
                  <li>One-on-one support sessions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessibilityPage;
