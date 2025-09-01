import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Video, CheckCircle, CreditCard, Calendar, Play, Film, Zap } from 'lucide-react';

const VideoEditingPackage = () => {
  const navigate = useNavigate();

  const features = [
    'Professional video editing',
    'Color correction & grading',
    'Audio enhancement & mixing',
    'Motion graphics & animations',
    'Text overlays & captions',
    'Transitions & effects',
    'Multiple format delivery',
    'Thumbnail creation',
    'Social media optimization',
    'Brand consistency maintenance',
    'Unlimited revisions (within scope)',
    'Fast 48-72 hour turnaround'
  ];

  const videoTypes = [
    { name: 'Social Media Videos', duration: '15-60 seconds', description: 'Instagram Reels, YouTube Shorts, TikTok videos' },
    { name: 'YouTube Videos', duration: '5-15 minutes', description: 'Long-form content with intros, outros, and graphics' },
    { name: 'Promotional Videos', duration: '1-3 minutes', description: 'Product demos, service explanations, brand videos' },
    { name: 'Tutorial Videos', duration: '3-10 minutes', description: 'Educational content with screen recordings and overlays' }
  ];

  const scrollToForm = () => {
    navigate('/?scroll=form');
  };

  const handlePayNow = () => {
    console.log('Payment initiated for Video Editing');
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
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-xl mr-4">
                  <Video className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Video Editing
                  </h1>
                  <p className="text-lg text-gray-600">Monthly Retainer Package</p>
                </div>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                End-to-end editing for polished, eye-catching social content. 
                Transform your raw footage into professional videos that captivate your audience and drive engagement.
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

            {/* Video Types */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Types of Videos We Edit</h2>
              <div className="space-y-6">
                {videoTypes.map((type, index) => (
                  <div key={index} className="border-l-4 border-orange-500 pl-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{type.name}</h3>
                      <span className="text-sm font-medium text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                        {type.duration}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">{type.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Editing Process</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-orange-100 text-orange-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Footage Review</h3>
                    <p className="text-gray-600">We analyze your raw footage and understand your vision</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-orange-100 text-orange-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Professional Editing</h3>
                    <p className="text-gray-600">Cut, arrange, and enhance your video with professional techniques</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-orange-100 text-orange-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Enhancement & Effects</h3>
                    <p className="text-gray-600">Add graphics, transitions, color correction, and audio mixing</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-orange-100 text-orange-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Final Delivery</h3>
                    <p className="text-gray-600">Deliver in multiple formats optimized for different platforms</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Value Proposition */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Professional Video Editing Matters</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Play className="h-12 w-12 text-orange-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Higher Engagement</h3>
                  <p className="text-sm text-gray-600">Well-edited videos get 1200% more shares than text and images combined</p>
                </div>
                <div className="text-center">
                  <Film className="h-12 w-12 text-red-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Professional Quality</h3>
                  <p className="text-sm text-gray-600">Stand out from competitors with cinema-quality production</p>
                </div>
                <div className="text-center">
                  <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Time Saving</h3>
                  <p className="text-sm text-gray-600">Focus on your business while we handle the technical work</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Pricing & CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Pricing Card */}
              <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-orange-100">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    ₹12,000
                    <span className="text-lg font-normal text-gray-500">/month</span>
                  </div>
                  <p className="text-gray-600">Up to 8 videos per month</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Video length</span>
                    <span className="font-semibold">Up to 5 mins each</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Revisions</span>
                    <span className="font-semibold">Unlimited</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Turnaround</span>
                    <span className="font-semibold">48-72 hours</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Thumbnails</span>
                    <span className="font-semibold text-green-600">✓ Included</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <button
                    onClick={scrollToForm}
                    className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition-all duration-300 flex items-center justify-center"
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

              {/* Additional Services */}
              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 mt-6">
                <h3 className="font-semibold text-orange-800 mb-3">Additional Services</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-orange-700">Rush delivery (24hrs)</span>
                    <span className="font-semibold">₹2,000 extra</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-700">Long-form video (10+ mins)</span>
                    <span className="font-semibold">₹1,500 extra</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-700">Advanced animations</span>
                    <span className="font-semibold">₹3,000 extra</span>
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

export default VideoEditingPackage;