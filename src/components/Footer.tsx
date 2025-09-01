import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'form') {
      navigate('/book-audit');
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold text-white mb-4">
              DigitalGrow
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Your trusted partner in digital marketing excellence. We help brands unlock their growth potential through data-driven strategies and creative solutions.
            </p>
            <button
              onClick={() => scrollToSection('form')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Started Today
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('reviews')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('form')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Book Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
         <div>
  <h3 className="text-lg font-semibold mb-4">Our Services</h3>
  <ul className="space-y-3 text-gray-400">
    <li>
      <a href="/packages/website-development" className="hover:text-white transition-colors">
        Website Development
      </a>
    </li>
    <li>
      <a href="/packages/meta-ads" className="hover:text-white transition-colors">
        Meta Ads Management
      </a>
    </li>
    <li>
      <a href="/packages/google-ads" className="hover:text-white transition-colors">
        Google Ads Management
      </a>
    </li>
    <li>
      <a href="/packages/social-media" className="hover:text-white transition-colors">
        Social Media Management
      </a>
    </li>
    <li>
      <a href="/packages/video-editing" className="hover:text-white transition-colors">
        Video Editing
      </a>
    </li>
    <li>
      <a href="/packages/content-creation" className="hover:text-white transition-colors">
        Content Creation
      </a>
    </li>
  </ul>
</div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400">+91 77095 09724</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400">hello@digitalgrow.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400">Pune, India</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400">Mon-Sat: 9AM-6PM IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 DigitalGrow. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;