import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, MapPin, GraduationCap, Heart, Globe, Award } from 'lucide-react';

const Careers: React.FC = () => {
  const jobOpenings = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experience: '5+ years',
      description: 'Join our engineering team to build amazing user experiences for our restaurant platform.',
      requirements: [
        'Strong experience with React, TypeScript, and modern web technologies',
        'Experience with state management (Redux, Zustand)',
        'Knowledge of responsive design and accessibility',
        'Experience with testing frameworks (Jest, React Testing Library)'
      ]
    },
    {
      id: '2',
      title: 'Product Manager',
      department: 'Product',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Drive product strategy and execution for our restaurant management features.',
      requirements: [
        'Experience in product management for SaaS or marketplace platforms',
        'Strong analytical and data-driven decision making',
        'Experience with user research and product discovery',
        'Excellent communication and stakeholder management skills'
      ]
    },
    {
      id: '3',
      title: 'Restaurant Success Manager',
      department: 'Operations',
      location: 'New York, NY',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Help restaurants grow their business through our platform.',
      requirements: [
        'Experience in restaurant industry or food service',
        'Strong relationship building and account management skills',
        'Experience with CRM systems and sales processes',
        'Passion for helping small businesses succeed'
      ]
    },
    {
      id: '4',
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Create beautiful and intuitive user experiences for our platform.',
      requirements: [
        'Strong portfolio showcasing web and mobile design work',
        'Experience with design systems and component libraries',
        'Proficiency in Figma, Sketch, or similar design tools',
        'Understanding of user research and usability principles'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Join Our Team</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Help us revolutionize the restaurant industry and create amazing experiences for customers and restaurant owners.
          </p>
        </div>

        {/* Why Work With Us */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Why Work With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <Heart className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Passionate Team</h3>
              <p className="text-gray-600">Work with people who love food and technology</p>
            </div>
            <div className="text-center">
              <Globe className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Remote Friendly</h3>
              <p className="text-gray-600">Flexible work arrangements and remote options</p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Growth Opportunities</h3>
              <p className="text-gray-600">Fast-paced environment with room to grow</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Great Benefits</h3>
              <p className="text-gray-600">Competitive salary, health insurance, and more</p>
            </div>
          </div>
        </div>

        {/* Culture Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Culture</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">What We Value</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <Heart className="w-5 h-5 text-orange-500 mr-3 mt-1" />
                  <span>Passion for food and creating great experiences</span>
                </li>
                <li className="flex items-start">
                  <Users className="w-5 h-5 text-orange-500 mr-3 mt-1" />
                  <span>Collaboration and teamwork</span>
                </li>
                <li className="flex items-start">
                  <Globe className="w-5 h-5 text-orange-500 mr-3 mt-1" />
                  <span>Innovation and continuous learning</span>
                </li>
                <li className="flex items-start">
                  <Award className="w-5 h-5 text-orange-500 mr-3 mt-1" />
                  <span>Excellence in everything we do</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Perks & Benefits</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Competitive salary and equity packages</li>
                <li>• Comprehensive health, dental, and vision insurance</li>
                <li>• Flexible work hours and remote work options</li>
                <li>• Professional development and learning budget</li>
                <li>• Team events and company retreats</li>
                <li>• Free meals and restaurant discounts</li>
                <li>• Unlimited PTO and paid parental leave</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Job Openings */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Open Positions</h2>
          <div className="space-y-6">
            {jobOpenings.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Briefcase className="w-4 h-4 mr-1" />
                        {job.department}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {job.location}
                      </span>
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {job.type}
                      </span>
                      <span className="flex items-center">
                        <GraduationCap className="w-4 h-4 mr-1" />
                        {job.experience}
                      </span>
                    </div>
                  </div>
                  <button className="mt-4 lg:mt-0 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                    Apply Now
                  </button>
                </div>
                <p className="text-gray-600 mb-4">{job.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Requirements:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    {job.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Don't See Your Role?</h2>
          <p className="text-lg text-gray-600 mb-6">
            We're always looking for talented people to join our team. Send us your resume and let's talk!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors">
              Send Resume
            </button>
            <Link
              to="/about"
              className="border border-orange-500 text-orange-500 px-8 py-3 rounded-lg hover:bg-orange-50 transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;



