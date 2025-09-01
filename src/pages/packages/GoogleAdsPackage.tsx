import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, CheckCircle, CreditCard, Calendar, Target, TrendingUp, Award } from 'lucide-react';

const GoogleAdsPackage = () => {
  const navigate = useNavigate();

  const features = [
    'Comprehensive keyword research',
    'Competitive analysis',
    'Search campaigns setup',
    'Display campaigns management',
    'Shopping campaigns (if applicable)',
    'Landing page optimization',
    'Conversion tracking setup',
    'Quality Score optimization',
    'Bid management & optimization',
    'Weekly performance reports',
    'Monthly strategy reviews',
    'Dedicated Google Ads specialist'
  ];

  const scrollToForm = () => {
    navigate('/?scroll=form');
  };

  const handlePayNow = () => {
    console.log('Payment initiated for Google Ads Management');
    alert('Payment gateway integration - This would connect to Razorpay in production');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </button>
            <div className="text-xl font-bold text-purple-600">DigitalGrow</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Package Details */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-xl mr-4">
                  <Search className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Google Ads Management
                  </h1>
                  <p className="text-lg text-gray-600">Monthly Retainer Package</p>
                </div>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                Keyword research, ad creation, and optimization for qualified leads. 
                Dominate search results and capture high-intent customers when they're ready to buy.
              </p>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                What's Included
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Campaign Types */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Campaign Types</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Search Campaigns</h3>
                  <p className="text-gray-600 text-sm">Target users actively searching for your products/services</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Display Campaigns</h3>
                  <p className="text-gray-600 text-sm">Reach potential customers across Google's partner sites</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Shopping Campaigns</h3>
                  <p className="text-gray-600 text-sm">Showcase products directly in search results</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">YouTube Ads</h3>
                  <p className="text-gray-600 text-sm">Video advertising on the world's second largest search engine</p>
                </div>
              </div>
            </div>

            {/* Why Google Ads */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Google Ads Work</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Target className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">High Intent Traffic</h3>
                  <p className="text-sm text-gray-600">Reach users actively searching for solutions</p>
                </div>
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Measurable Results</h3>
                  <p className="text-sm text-gray-600">Track every click, conversion, and rupee spent</p>
                </div>
                <div className="text-center">
                  <Award className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Instant Visibility</h3>
                  <p className="text-sm text-gray-600">Appear at the top of search results immediately</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Pricing & CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Pricing Card */}
              <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-green-100">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    ₹18,000
                    <span className="text-lg font-normal text-gray-500">/month</span>
                  </div>
                  <p className="text-gray-600">Monthly Management Fee</p>
                  <p className="text-sm text-gray-500 mt-2">+ Ad Spend Budget (Managed)</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Account Setup</span>
                    <span className="font-semibold">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Keyword Research</span>
                    <span className="font-semibold">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Ad Creation</span>
                    <span className="font-semibold text-green-600">✓ Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Minimum Ad Spend</span>
                    <span className="font-semibold">₹15,000/month</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <button
                    onClick={scrollToForm}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 flex items-center justify-center"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Strategy Session
                  </button>

                  <button
                    onClick={handlePayNow}
                    className="w-full bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center"
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    Pay Now
                  </button>
                </div>

                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-2">🔒 Secure payment with Razorpay</p>
                  <p className="text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    ✓ Google Partner Certified Team
                  </p>
                </div>
              </div>

              {/* Guarantee Card */}
              <div className="bg-green-100 border border-green-200 rounded-2xl p-6 mt-6">
                <h3 className="font-semibold text-green-800 mb-2">Performance Guarantee</h3>
                <p className="text-green-700 text-sm">
                  We guarantee improved performance within 90 days or get your money back.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleAdsPackage;