import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Monitor, 
  Target, 
  Search, 
  Instagram, 
  Video, 
  PenTool,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      id: 'website-development',
      name: 'Website Development',
      description: 'Modern, responsive websites tailored to convert visitors into clients',
      icon: Monitor,
      color: 'from-blue-500 to-cyan-500',
      path: '/packages/website-development'
    },
    {
      id: 'meta-ads',
      name: 'Meta Ads Management',
      description: 'Full-funnel Facebook and Instagram campaigns managed for maximum ROI',
      icon: Target,
      color: 'from-pink-500 to-rose-500',
      path: '/packages/meta-ads'
    },
    {
      id: 'google-ads',
      name: 'Google Ads Management',
      description: 'Keyword research, ad creation, and optimization for qualified leads',
      icon: Search,
      color: 'from-green-500 to-emerald-500',
      path: '/packages/google-ads'
    },
    {
      id: 'social-media',
      name: 'Social Media Account Management',
      description: 'Consistent posting, growth tracking, and community engagement',
      icon: Instagram,
      color: 'from-purple-500 to-violet-500',
      path: '/packages/social-media'
    },
    {
      id: 'video-editing',
      name: 'Video Editing',
      description: 'End-to-end editing for polished, eye-catching social content',
      icon: Video,
      color: 'from-orange-500 to-red-500',
      path: '/packages/video-editing'
    },
    {
      id: 'content-creation',
      name: 'Content Creation',
      description: 'Original, scroll-stopping content to fuel your brand\'s voice',
      icon: PenTool,
      color: 'from-indigo-500 to-blue-500',
      path: '/packages/content-creation'
    }
  ];

  const handleLearnMore = (path: string) => {
    navigate(path);
  };

  const scrollToForm = () => {
    navigate('/book-audit');
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-600">Monthly Retainer</span> Services
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive suite of digital marketing services. Each package is designed to deliver measurable results and accelerate your business growth.
          </p>
          <div className="mt-6">
            <button
              onClick={scrollToForm}
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center justify-center mx-auto group"
            >
              Get a custom package recommendation
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              >
                {/* Service Icon */}
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <IconComponent className="h-8 w-8 text-white" />
                </div>

                {/* Service Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.name}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleLearnMore(service.path)}
                    className="flex-1 bg-white text-coral-500 border-2 border-coral-500 px-4 py-2 rounded-lg font-semibold hover:bg-coral-500 hover:text-white transition-all duration-300 text-center"
                  >
                    Learn More
                  </button>
                </div>
              </div> // ✅ closed service card
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Not sure which service is right for you?
          </h3>
          <p className="text-gray-600 mb-6">
            Book a free strategy session and let our experts analyze your business needs
          </p>
          <button
            onClick={scrollToForm}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Get Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
