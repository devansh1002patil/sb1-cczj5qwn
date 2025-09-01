import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, Phone, ArrowLeft, Sparkles } from 'lucide-react';

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const handleBackHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div className="relative mb-8">
          <div className="bg-green-500 rounded-full p-6 inline-flex items-center justify-center shadow-lg">
            <CheckCircle className="h-16 w-16 text-white" />
          </div>
          <div className="absolute -top-2 -right-2">
            <Sparkles className="h-8 w-8 text-yellow-400 animate-pulse" />
          </div>
        </div>

        {/* Main Message */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          🎉 Thank You for Booking Your Strategy Session & Audit!
        </h1>

        <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Our team will reach out at your preferred time to discuss how we can help 
            <span className="text-blue-600 font-semibold"> accelerate your brand's digital growth</span>.
          </p>

          {/* What Happens Next */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <Calendar className="h-8 w-8 text-blue-600 mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-900 mb-2">Strategy Session</h3>
              <p className="text-sm text-gray-600">
                We'll analyze your current digital presence and identify growth opportunities
              </p>
            </div>

            <div className="bg-purple-50 rounded-xl p-6">
              <Phone className="h-8 w-8 text-purple-600 mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-900 mb-2">Expert Consultation</h3>
              <p className="text-sm text-gray-600">
                Get actionable insights and a customized roadmap for your business
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 mb-4">What to Expect:</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full w-3 h-3 mr-3"></div>
                <span className="text-sm text-gray-700">Confirmation email sent to your inbox</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500 rounded-full w-3 h-3 mr-3"></div>
                <span className="text-sm text-gray-700">Our expert will call you at your preferred time</span>
              </div>
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full w-3 h-3 mr-3"></div>
                <span className="text-sm text-gray-700">Receive your personalized growth strategy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Important Note */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg mb-8">
          <p className="text-sm text-yellow-800">
            <strong>Important:</strong> Please keep your phone available at the scheduled time. 
            If you need to reschedule, reply to the confirmation email we've sent you.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleBackHome}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </button>

          <a
            href="tel:+919876543210"
            className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
          >
            <Phone className="h-5 w-5 mr-2" />
            Call Us Now
          </a>
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-2">Questions? We're here to help!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
            <a href="tel:+919876543210" className="text-blue-600 hover:text-blue-700 font-medium">
              📞 +91 77095 09724
            </a>
            <a href="mailto:hello@digitalgrow.com" className="text-blue-600 hover:text-blue-700 font-medium">
              📧 hello@digitalgrow.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;