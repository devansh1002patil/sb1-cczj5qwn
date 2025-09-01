import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Gift, Smile } from 'lucide-react';

const PrepaymentPackage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(() => location.state?.plan || null);

  // Persist the selected plan
  useEffect(() => {
    if (plan) {
      localStorage.setItem('selectedPlan', JSON.stringify(plan));
    } else {
      const stored = localStorage.getItem('selectedPlan');
      if (stored) setPlan(JSON.parse(stored));
    }
  }, [plan]);

  // Fallback view if no plan is chosen
  if (!plan) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-red-200 via-red-300 to-red-200">
        <div className="bg-white rounded-xl p-10 shadow-xl max-w-md text-center">
          <h2 className="text-2xl font-bold text-red-700 mb-4">No Package Selected</h2>
          <p className="mb-6 text-red-600">Looks like you haven't selected a package yet.</p>
          <button
            onClick={() => navigate('/packages/website-development')}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Go Back to Packages
          </button>
        </div>
      </div>
    );
  }

  const handlePayNow = () => {
    alert(`Thank you for choosing the ${plan.name}! 🎉\nWe're processing your payment.`);
    // Replace alert with real payment integration
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex justify-center items-center py-16 px-6">
      {/* Card wrapper */}
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-6 sm:p-10 md:p-12 relative overflow-hidden">

        {/* Decorative circles: ignore clicks and stay beneath content */}
        <div className="pointer-events-none -z-10 absolute top-[-100px] left-[-150px] w-72 h-72 bg-purple-200 rounded-full opacity-40 animate-pulse" />
        <div className="pointer-events-none -z-10 absolute bottom-[-120px] right-[-100px] w-96 h-96 bg-blue-300 rounded-full opacity-30 animate-pulse animation-delay-2000" />

        {/* Header */}
        <div className="flex items-center mb-8 space-x-4">
          <Gift className="w-10 h-10 text-purple-600 animate-bounce" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center md:text-left text-purple-700">
            {plan.name} Prepayment Overview
          </h1>
        </div>

        {/* Plan highlight */}
        <p className="text-lg text-gray-700 mb-8 max-w-xl">{plan.highlight}</p>

        {/* Features list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {plan.bullets.map((bullet, idx) => (
            <div key={idx} className="flex items-start space-x-3">
              <CheckMarkIcon />
              <span className="text-gray-800 text-base">{bullet}</span>
            </div>
          ))}
        </div>

        {/* Price */}
        <div className="mb-10 text-center">
          <p className="text-xl text-purple-600 font-semibold mb-2">Total Amount Due</p>
          <p className="text-6xl font-extrabold text-gray-900">
            ₹{plan.price.toLocaleString('en-IN')}
          </p>
        </div>

        {/* Pay Now button */}
        <button
          onClick={handlePayNow}
          aria-label={`Pay now for ${plan.name}`}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:ring-4 focus:ring-purple-300 text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center justify-center space-x-3 transition"
        >
          <CreditCard className="w-7 h-7" />
          <span className="text-xl">Pay Now</span>
        </button>

        {/* Easter-egg message */}
        <div className="mt-6 text-center text-purple-500 font-semibold text-lg select-none cursor-default">
          <Smile className="inline-block w-6 h-6 animate-spin-slow mr-2" />
          🎉 Thanks for choosing us! You're awesome!
        </div>
      </div>
    </div>
  );
};

// Checkmark icon
const CheckMarkIcon = () => (
  <svg
    className="w-6 h-6 text-green-500 flex-shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export default PrepaymentPackage;
