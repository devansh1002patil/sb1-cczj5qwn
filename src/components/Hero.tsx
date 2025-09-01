import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, TrendingUp, Users, Target } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  
  const scrollToForm = () => {
    navigate('/book-audit');
  };

  return (
    <section id="hero" className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              <span className="text-purple-600">Unlock Your Brand's Growth:</span>
              <br />
              <span className="text-blue-600">Book a Free Strategy Session & Audit Today</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Fill in your details to schedule your complimentary audit and strategy call with our experts
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button
                onClick={scrollToForm}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center group"
              >
                Get Free Audit & Strategy
                <ArrowDown className="ml-2 h-5 w-5 group-hover:animate-bounce" />
              </button>
              
              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-coral-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-coral-600 transition-all duration-300 border-2 border-coral-500"
              >
                View Services
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start text-sm text-gray-600">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-2" />
                <span>500+ Happy Clients</span>
              </div>
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
                <span>300% Average ROI</span>
              </div>
              <div className="flex items-center">
                <Target className="h-5 w-5 text-purple-600 mr-2" />
                <span>Free Strategy Session</span>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image/Illustration */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">200%</div>
                    <div className="text-sm text-gray-600">Lead Growth</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="text-2xl font-bold text-green-600">150%</div>
                    <div className="text-sm text-gray-600">Sales Boost</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="text-2xl font-bold text-purple-600">90%</div>
                    <div className="text-sm text-gray-600">Client Retention</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="text-2xl font-bold text-orange-600">24/7</div>
                    <div className="text-sm text-gray-600">Support</div>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Real Results Dashboard
                  </h3>
                  <p className="text-sm text-gray-600">
                    Track your growth in real-time with our comprehensive analytics
                  </p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-coral-500 text-white p-3 rounded-full shadow-lg animate-pulse">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-green-500 text-white p-3 rounded-full shadow-lg animate-bounce">
              <Target className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;