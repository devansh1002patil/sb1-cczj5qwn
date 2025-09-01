import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Instagram, CheckCircle, CreditCard, Calendar, Users, Heart, MessageCircle } from 'lucide-react';

const SocialMediaPackage = () => {
  const navigate = useNavigate();

  const features = [
    'Content calendar planning',
    '15-20 posts per month',
    'Custom graphics & visuals',
    'Platform-specific optimization',
    'Community management',
    'Hashtag research & strategy',
    'Competitor analysis',
    'Monthly analytics reports',
    'Story content creation',
    'Engagement optimization',
    'Brand voice development',
    'Social media strategy consulting'
  ];

  const platforms = [
    { name: 'Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
    { name: 'Facebook', color: 'bg-blue-600' },
    { name: 'LinkedIn', color: 'bg-blue-700' },
    { name: 'Twitter', color: 'bg-blue-400' },
    { name: 'YouTube', color: 'bg-red-600' },
    { name: 'Google Business', color: 'bg-green-600' }
  ];

  const scrollToForm = () => {
    navigate('/?scroll=form');
  };

  const handlePayNow = () => {
    console.log('Payment initiated for Social Media Management');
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
                <div className="bg-gradient-to-r from-purple-500 to-violet-500 p-3 rounded-xl mr-4">
                  <Instagram className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Social Media Account Management
                  </h1>
                  <p className="text-lg text-gray-600">Monthly Retainer Package</p>
                </div>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                Consistent posting, growth tracking, and community engagement. 
                Build a strong social media presence that connects with your audience and drives business growth.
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

            {/* Platforms */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Platforms We Manage</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {platforms.map((platform, index) => (
                  <div key={index} className={`${platform.color} text-white rounded-lg p-4 text-center font-semibold`}>
                    {platform.name}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Choose up to 3 platforms included in your package. Additional platforms available for ₹3,000/month each.
              </p>
            </div>

            {/* Content Strategy */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Content Strategy</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Brand Analysis</h3>
                    <p className="text-gray-600">Understanding your brand voice, audience, and objectives</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Content Planning</h3>
                    <p className="text-gray-600">Creating a comprehensive content calendar aligned with your goals</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Content Creation</h3>
                    <p className="text-gray-600">Producing engaging visuals, copy, and multimedia content</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Community Management</h3>
                    <p className="text-gray-600">Engaging with your audience and building meaningful relationships</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What We Track</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Users className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Follower Growth</h3>
                  <p className="text-sm text-gray-600">Quality audience growth and retention</p>
                </div>
                <div className="text-center">
                  <Heart className="h-12 w-12 text-pink-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Engagement Rate</h3>
                  <p className="text-sm text-gray-600">Likes, comments, shares, and saves</p>
                </div>
                <div className="text-center">
                  <MessageCircle className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Reach & Impressions</h3>
                  <p className="text-sm text-gray-600">Content visibility and brand awareness</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Pricing & CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Pricing Card */}
              <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-purple-100">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    ₹15,000
                    <span className="text-lg font-normal text-gray-500">/month</span>
                  </div>
                  <p className="text-gray-600">For up to 3 platforms</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Posts per month</span>
                    <span className="font-semibold">15-20 posts</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Custom graphics</span>
                    <span className="font-semibold">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Community management</span>
                    <span className="font-semibold text-green-600">✓ Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Monthly reports</span>
                    <span className="font-semibold text-green-600">✓ Included</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <button
                    onClick={scrollToForm}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center"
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
                    ✓ 30-Day Money Back Guarantee
                  </p>
                </div>
              </div>

              {/* Add-ons Card */}
              <div className="bg-purple-50 border border-purple-100 rounded-2xl p-6 mt-6">
                <h3 className="font-semibold text-purple-800 mb-3">Popular Add-ons</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-purple-700">Extra platform</span>
                    <span className="font-semibold">₹3,000/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Video content</span>
                    <span className="font-semibold">₹5,000/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Influencer outreach</span>
                    <span className="font-semibold">₹8,000/mo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaPackage;