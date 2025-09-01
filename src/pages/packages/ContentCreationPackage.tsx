import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PenTool, CheckCircle, CreditCard, Calendar, FileText, Image, Lightbulb } from 'lucide-react';

const ContentCreationPackage = () => {
  const navigate = useNavigate();

  const features = [
    'Content strategy development',
    'Blog post writing (4-6 per month)',
    'Social media captions',
    'Email newsletter content',
    'Website copy optimization',
    'SEO-optimized content',
    'Brand voice consistency',
    'Content calendar planning',
    'Graphic design elements',
    'Infographic creation',
    'Content performance tracking',
    'Monthly content reports'
  ];

  const contentTypes = [
    { name: 'Blog Posts', icon: FileText, description: 'In-depth articles that establish your expertise' },
    { name: 'Social Media Content', icon: Image, description: 'Engaging posts, captions, and stories' },
    { name: 'Website Copy', icon: PenTool, description: 'Compelling copy that converts visitors' },
    { name: 'Email Content', icon: FileText, description: 'Newsletters and marketing emails' }
  ];

  const scrollToForm = () => {
    navigate('/?scroll=form');
  };

  const handlePayNow = () => {
    console.log('Payment initiated for Content Creation');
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
                <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-3 rounded-xl mr-4">
                  <PenTool className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Content Creation
                  </h1>
                  <p className="text-lg text-gray-600">Monthly Retainer Package</p>
                </div>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                Original, scroll-stopping content to fuel your brand's voice. 
                Build authority, engage your audience, and drive conversions with strategically crafted content.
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

            {/* Content Types */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Types of Content We Create</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contentTypes.map((type, index) => {
                  const IconComponent = type.icon;
                  return (
                    <div key={index} className="flex items-start p-4 bg-gray-50 rounded-xl">
                      <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg mr-4">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{type.name}</h3>
                        <p className="text-gray-600 text-sm">{type.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Content Strategy */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Content Strategy Process</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-indigo-100 text-indigo-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Brand Voice Discovery</h3>
                    <p className="text-gray-600">Understanding your unique voice, tone, and messaging</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-indigo-100 text-indigo-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Audience Research</h3>
                    <p className="text-gray-600">Analyzing your target audience's needs, interests, and pain points</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-indigo-100 text-indigo-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Content Planning</h3>
                    <p className="text-gray-600">Creating a strategic content calendar aligned with your goals</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-indigo-100 text-indigo-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Content Creation & Optimization</h3>
                    <p className="text-gray-600">Producing high-quality, SEO-optimized content that converts</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Quality Content Matters</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Lightbulb className="h-12 w-12 text-indigo-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Establish Authority</h3>
                  <p className="text-sm text-gray-600">Position yourself as an industry expert and thought leader</p>
                </div>
                <div className="text-center">
                  <FileText className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Drive Organic Traffic</h3>
                  <p className="text-sm text-gray-600">SEO-optimized content brings qualified visitors to your site</p>
                </div>
                <div className="text-center">
                  <PenTool className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Build Trust</h3>
                  <p className="text-sm text-gray-600">Consistent, valuable content builds relationships with customers</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Pricing & CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Pricing Card */}
              <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-indigo-100">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    ₹18,000
                    <span className="text-lg font-normal text-gray-500">/month</span>
                  </div>
                  <p className="text-gray-600">Comprehensive Content Package</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Blog posts</span>
                    <span className="font-semibold">4-6 per month</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Social media captions</span>
                    <span className="font-semibold">20+ per month</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">SEO optimization</span>
                    <span className="font-semibold text-green-600">✓ Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Content strategy</span>
                    <span className="font-semibold text-green-600">✓ Included</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <button
                    onClick={scrollToForm}
                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center"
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

              {/* Sample Topics */}
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 mt-6">
                <h3 className="font-semibold text-indigo-800 mb-3">Sample Content Topics</h3>
                <div className="space-y-2 text-sm text-indigo-700">
                  <div>• Industry trends and insights</div>
                  <div>• How-to guides and tutorials</div>
                  <div>• Case studies and success stories</div>
                  <div>• Behind-the-scenes content</div>
                  <div>• Product/service spotlights</div>
                  <div>• Customer testimonials</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCreationPackage;