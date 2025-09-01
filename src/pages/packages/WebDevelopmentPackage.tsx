import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Monitor, CheckCircle, CreditCard, Calendar } from 'lucide-react';

const WebDevelopmentPackage = () => {
  const navigate = useNavigate();
  const plans = useMemo(() => [
    {
      id: 'basic',
      name: 'Basic Website',
      price: 5000,
      highlight: 'Single-page modern site',
      bullets: [
        'Responsive & SEO-friendly',
        'Contact form integration',
        '2 rounds of revisions',
        'Great for portfolios/landing pages',
      ],
    },
    {
      id: 'standard',
      name: 'Standard Website',
      price: 10000,
      highlight: 'Most Popular',
      bullets: [
        'Up to 5 pages',
        'SEO setup + Google Analytics',
        'Basic CMS (edit text & images)',
        'Social media integration',
        '5 rounds of revisions',
      ],
      popular: true,
    },
    {
      id: 'premium',
      name: 'Premium E‑Commerce',
      price: 25000,
      highlight: 'Full store & growth ready',
      bullets: [
        'Products, cart, checkout',
        'Payment gateway integration',
        'Advanced SEO & speed',
        'Training to manage store',
        '1 month free maintenance',
        'Unlimited revisions',
      ],
    },
  ], []);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const selectedPlan = selectedPlanId ? plans.find(p => p.id === selectedPlanId) : null;
  const [showSelectWarning, setShowSelectWarning] = useState(false);
  const features = [
    'Responsive design for all devices',
    'SEO-optimized structure',
    'Fast loading speed optimization',
    'Contact forms integration',
    'Google Analytics setup',
    'SSL certificate setup',
    'E-commerce functionality (if needed)',
    'Technical support',
  ];
  // handleCheckout navigates to PrepaymentPackage page passing selected plan as state
  const handleCheckout = () => {
    if (!selectedPlan) {
      setShowSelectWarning(true);
      setTimeout(() => setShowSelectWarning(false), 3000);
      return;
    }
    navigate('/packages/prepayment', { state: { plan: selectedPlan } });
  };
  const currency = (n: number) => `₹${n.toLocaleString('en-IN')}`;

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
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Intro */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-xl mr-4">
                  <Monitor className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Website Development Packages
                  </h1>
                </div>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed">
                Modern, responsive websites tailored to convert visitors into clients. Get a
                professional online presence that drives results and grows with your business.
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

            {/* Package chooser */}
            <div className="mb-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Choose Your Package</h3>
                </div>
                <div className="space-y-4">
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`flex items-center justify-between bg-gray-50 rounded-xl border p-6 hover:shadow-md transition-all cursor-pointer ${
                        plan.popular ? 'border-purple-400 bg-purple-50' : 'border-gray-200'
                      } ${
                        selectedPlanId === plan.id ? 'ring-2 ring-green-500 bg-green-50 border-green-300' : ''
                      }`}
                      onClick={() => {
                        setSelectedPlanId(plan.id);
                        setShowSelectWarning(false);
                      }}
                    >
                      {/* Package Info */}
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">{plan.name}</h4>
                          {plan.popular && (
                            <span className="ml-2 text-xs font-semibold text-purple-700 bg-purple-200 px-2 py-1 rounded-full">
                              Most Popular
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-2">{plan.highlight}</p>
                        <div className="text-2xl font-bold text-gray-900 mb-2">{currency(plan.price)}</div>
                        <div className="flex flex-wrap gap-2">
                          {plan.bullets.slice(0, 3).map((bullet, i) => (
                            <span key={i} className="text-xs text-gray-600 bg-white px-2 py-1 rounded border">
                              {bullet}
                            </span>
                          ))}
                          {plan.bullets.length > 3 && (
                            <span className="text-xs text-gray-500">
                              +{plan.bullets.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Select button */}
                      <div className="ml-6 flex-shrink-0">
                        <button
                          onClick={() => {
                            setSelectedPlanId(plan.id);
                            setShowSelectWarning(false);
                          }}
                          className={`px-6 py-2.5 rounded-lg font-semibold transition-all min-w-[120px] ${
                            selectedPlanId === plan.id
                              ? 'bg-green-600 text-white hover:bg-green-700'
                              : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
                          }`}
                        >
                          {selectedPlanId === plan.id ? '✓ Selected' : 'Select'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800 text-center">
                    💡 All packages include responsive design, SEO setup, and SSL certificate
                  </p>
                </div>
              </div>
            </div>

            {/* Additional sections unchanged */}
          </div>
          {/* Right Column */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Pricing Card */}
              <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-blue-100">
                <div className="text-center mb-4">
                  {selectedPlan ? (
                    <>
                      <div className="text-sm uppercase tracking-wide text-blue-600 font-semibold mb-1">
                        {selectedPlan.name}
                      </div>
                      <div className="text-4xl font-bold text-gray-900 mb-2">
                        {currency(selectedPlan.price)}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-sm uppercase tracking-wide text-gray-500 font-semibold mb-1">
                        No plan selected
                      </div>
                      <div className="text-xl font-semibold text-gray-800 mb-2">
                        Select a package to see price
                      </div>
                    </>
                  )}
                </div>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Setup Fee</span>
                    <span className="font-semibold">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Domain & Hosting</span>
                    <span className="font-semibold">First Year Free</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">SSL Certificate</span>
                    <span className="font-semibold">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Ongoing Support</span>
                    <span className="font-semibold text-green-600">Optional</span>
                  </div>
                </div>
                {showSelectWarning && (
                  <div className="mb-3 text-center text-sm font-medium text-red-600">
                    Please select a package first.
                  </div>
                )}
                <div className="space-y-3 mb-6">
                  {/* Button now goes to /book-audit */}
                  <button
                    onClick={() => navigate('/book-audit')}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Strategy Session
                  </button>
                  <button
                    onClick={handleCheckout}
                    disabled={!selectedPlan}
                    className={`w-full py-3 px-6 rounded-lg font-semibold flex items-center justify-center transition-colors ${
                      selectedPlan
                        ? 'bg-orange-500 text-white hover:bg-orange-600'
                        : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    }`}
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    {selectedPlan ? `Checkout (${currency(selectedPlan.price)})` : 'Checkout'}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mb-2 text-center">
                  🔒 Secure payment with Razorpay
                </p>
              </div>
              {/* Contact Card */}
              <div className="bg-gray-900 text-white rounded-2xl p-6 mt-6">
                <h3 className="font-semibold mb-3">Need a Custom Quote?</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Have specific requirements? Let's discuss a custom package for your needs.
                </p>
                <a
                  href="tel:+917709509724"
                  className="text-blue-400 hover:text-blue-300 font-semibold text-sm"
                >
                  📞 +91 77095 09724
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebDevelopmentPackage;
