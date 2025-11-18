import React from 'react';
import Hero from '../components/home/Hero';
import Dashboard from '../components/home/Dashboard';
import { Briefcase, FileText, Users, BarChart } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="pt-16">
      <Hero />
      
      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 font-display">How Kiko AI Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform streamlines your recruitment process from job posting to candidate selection.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 rounded-xl p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-primary mb-4">
                <Briefcase size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 font-display">Create Job Posts</h3>
              <p className="text-gray-600">
                Create perfect job descriptions in minutes with our AI assistant that guides you through the process.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-primary mb-4">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 font-display">Screen Candidates</h3>
              <p className="text-gray-600">
                Automatically screen and rank candidates based on skills, experience, and cultural fit.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-primary mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 font-display">Interview Assistance</h3>
              <p className="text-gray-600">
                Generate custom interview questions and evaluate responses with our AI tools.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-primary mb-4">
                <BarChart size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 font-display">Analytics & Insights</h3>
              <p className="text-gray-600">
                Track recruitment metrics and gain valuable insights to optimize your hiring process.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 font-display">What Our Customers Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Kiko AI has transformed the recruitment process for companies of all sizes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sarah Johnson</h4>
                  <p className="text-sm text-gray-600">HR Director, TechCorp</p>
                </div>
              </div>
              <p className="text-gray-700">
                "Kiko AI has cut our time-to-hire by 40%. The AI-generated job descriptions attract better candidates, and the screening tools save our recruiters hours of work."
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Michael Chen</h4>
                  <p className="text-sm text-gray-600">Talent Acquisition, Innovate Inc</p>
                </div>
              </div>
              <p className="text-gray-700">
                "The conversational interface makes creating detailed job postings incredibly simple. Our team loves how intuitive the platform is, and we're seeing higher quality applications."
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Emily Rodriguez</h4>
                  <p className="text-sm text-gray-600">Founder, StartupLaunch</p>
                </div>
              </div>
              <p className="text-gray-700">
                "As a small startup, we don't have a dedicated HR team. Kiko AI feels like having an HR expert on staff. It's helped us compete for talent with much larger companies."
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Dashboard/Demo */}
      <Dashboard />
      
      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-6 font-display">Ready to Transform Your Recruitment Process?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Join thousands of companies using Kiko AI to find the perfect candidates faster and more efficiently.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-8 py-3 bg-white text-primary font-medium rounded-full hover:bg-gray-100 transition-colors duration-300 shadow-lg">
              Get Started Free
            </button>
            <button className="px-8 py-3 bg-transparent text-white font-medium rounded-full border border-white hover:bg-white/10 transition-colors duration-300">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;