import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Phone, Mail, User, DollarSign, CheckCircle, ArrowLeft } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const Spinner = () => (
  <span className="inline-block h-5 w-5 mr-2 border-2 border-white/40 border-t-white rounded-full animate-spin align-middle" />
);

interface FormData {
  name: string;
  phone: string;
  email: string;
  services: string[];
  workedBefore: string;
  budget: string;
  description: string;
  date: string;
  time: string;
}

interface FormErrors {
  [key: string]: string;
}

const FORMSPARK_FORM_ID = 'ic9iwzP7Q';
const FORMSPARK_ENDPOINT = `https://submit-form.com/${FORMSPARK_FORM_ID}`;
const DESCRIPTION_WORD_LIMIT = 150;

const allTimeSlots = [
  '09:00','09:30','10:00','10:30','11:00','11:30',
  '12:00','12:30','13:00','13:30','14:00','14:30',
  '15:00','15:30','16:00','16:30','17:00','17:30'
];

function getWordCount(text: string) {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
}

const BookAuditPage: React.FC = () => {
  const navigate = useNavigate();
  const dateInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    services: [],
    workedBefore: '',
    budget: '',
    description: '',
    date: '',
    time: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    'Website Development',
    'Meta Ads Management',
    'Google Ads Management',
    'Social Media Account Management',
    'Video Editing',
    'Content Creation'
  ];

  // Compute available time slots based on selected date
  const availableTimeSlots = useMemo(() => {
    if (!formData.date) return allTimeSlots;

    const selectedDate = new Date(formData.date);
    const now = new Date();

    // Only filter if the selected date matches today
    if (
      selectedDate.getFullYear() === now.getFullYear() &&
      selectedDate.getMonth() === now.getMonth() &&
      selectedDate.getDate() === now.getDate()
    ) {
      // Current time in minutes
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      // Filter slots after current time
      return allTimeSlots.filter(slot => {
        const [hStr, mStr] = slot.split(':');
        const slotMinutes = parseInt(hStr) * 60 + parseInt(mStr);
        return slotMinutes > currentMinutes;
      });
    }
    return allTimeSlots;
  }, [formData.date]);

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    const words = value.trim().split(/\s+/);
    if (value.trim() === '' || words.length <= DESCRIPTION_WORD_LIMIT) {
      setFormData(prev => ({ ...prev, description: value }));
    } else if (words.length > DESCRIPTION_WORD_LIMIT) {
      setFormData(prev => ({
        ...prev,
        description: words.slice(0, DESCRIPTION_WORD_LIMIT).join(' ')
      }));
    }
  };

  const validatePhone = (phone: string): boolean => {
    const digitsOnly = phone.replace(/\D/g, '').replace(/^91/, '');
    return /^[6-9]\d{9}$/.test(digitsOnly);
  };

  const validateEmail = (email: string): boolean => {
    const regex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    return regex.test(email);
  };

  const validateBudget = (budget: string): boolean => {
    const numeric = parseInt(budget.replace(/[^\d]/g, ''), 10);
    return numeric >= 2500;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid Indian phone number (+91 XXXXX XXXXX)';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (formData.email !== formData.email.toLowerCase()) {
      newErrors.email = 'Email must be in lowercase only';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.services.length === 0) {
      newErrors.services = 'Please select at least one service';
    }

    if (!formData.workedBefore) newErrors.workedBefore = 'Please select an option';

    if (!formData.budget.trim()) {
      newErrors.budget = 'Budget is required';
    } else if (!validateBudget(formData.budget)) {
      newErrors.budget = 'Minimum budget is ₹2,500';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'This field is required';
    } else if (getWordCount(formData.description) > DESCRIPTION_WORD_LIMIT) {
      newErrors.description = `Maximum ${DESCRIPTION_WORD_LIMIT} words allowed`;
    }

    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time slot';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleServiceChange = (service: string) =>
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value.replace(/\s+/g, '');
    if (!input.startsWith('+91')) {
      input = '+91' + input.replace(/^\[+\]+/, '');
    }
    const digits = input.slice(3).replace(/\D/g, '');
    const limitedDigits = digits.slice(0, 10);
    let formatted = limitedDigits;
    if (limitedDigits.length > 5) {
      formatted = `${limitedDigits.slice(0, 5)} ${limitedDigits.slice(5)}`;
    }
    setFormData(prev => ({ ...prev, phone: `+91 ${formatted}` }));
  };

  const handleBudgetChange = (value: string) => {
    const numerics = value.replace(/[^\d]/g, '');
    const formatted = numerics ? `₹${parseInt(numerics, 10).toLocaleString('en-IN')}` : '';
    setFormData(prev => ({ ...prev, budget: formatted }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const payload = {
        _subject: 'New Lead: Free Strategy Session',
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        services: formData.services,
        workedBefore: formData.workedBefore,
        budget: formData.budget,
        description: formData.description,
        date: formData.date,
        time: formData.time,
        submittedAt: new Date().toISOString()
      };

      const res = await fetch(FORMSPARK_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        try {
          localStorage.setItem('leadFormSubmission', JSON.stringify(payload));
        } catch {}
        navigate('/thank-you');
      } else {
        let message = 'Something went wrong while submitting the form. Please try again.';
        try {
          const data = await res.json();
          if ((data as any)?.error) message = (data as any).error;
          if (Array.isArray((data as any)?.errors) && (data as any).errors?.message) {
            message = (data as any).errors.message;
          }
        } catch {}
        setSubmitError(message);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError('Submission failed. Please check your network and try again.');
    } finally {
      setIsSubmitting(false);
    }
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
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Your <span className="text-blue-600">Free Strategy Session</span> &{' '}
              <span className="text-purple-600">Audit</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Take the first step towards explosive growth. Our experts will analyze your current strategy and provide actionable insights.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Name */}
              <div>
                <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                  <User className="h-4 w-4 mr-2" /> Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="text-red-500 text-sm mt-2">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                  <Phone className="h-4 w-4 mr-2" /> Phone Number *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="+91 XXXXX XXXXX"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-2">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                  <Mail className="h-4 w-4 mr-2" /> Email ID *
                </label>
                <input
                  type="text"
                  value={formData.email}
                  onChange={e =>
                    setFormData(prev => ({ ...prev, email: e.target.value.toLowerCase().trim() }))
                  }
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
              </div>

              {/* Services */}
              <div>
                <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                  <CheckCircle className="h-4 w-4 mr-2" /> Services Interested In * (Select all that apply)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {services.map(service => (
                    <label key={service} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={formData.services.includes(service)}
                        onChange={() => handleServiceChange(service)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-3 text-sm text-gray-700">{service}</span>
                    </label>
                  ))}
                </div>
                {errors.services && <p className="text-red-500 text-sm mt-2">{errors.services}</p>}
              </div>

              {/* Worked Before */}
              <div>
                <label className="text-sm font-semibold text-blue-600 mb-3 block">Have You Worked With Anyone Before? *</label>
                <div className="flex gap-6">
                  {['Yes', 'No'].map(option => (
                    <label key={option} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="workedBefore"
                        value={option}
                        checked={formData.workedBefore === option}
                        onChange={e => setFormData(prev => ({ ...prev, workedBefore: e.target.value }))}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
                {errors.workedBefore && <p className="text-red-500 text-sm mt-2">{errors.workedBefore}</p>}
              </div>

              {/* Budget */}
              <div>
                <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                  <DollarSign className="h-4 w-4 mr-2" /> Monthly Budget *
                </label>
                <input
                  type="text"
                  value={formData.budget}
                  onChange={e => handleBudgetChange(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.budget ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Minimum ₹2,500"
                />
                {errors.budget && <p className="text-red-500 text-sm mt-2">{errors.budget}</p>}
              </div>

              {/* Description - after budget, before date/time */}
              <div className="relative">
                <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                  Describe what you’re looking for *
                </label>
                <textarea
                  value={formData.description}
                  onChange={handleDescriptionChange}
                  rows={5}
                  maxLength={1250}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Describe what you’re looking for (max 150 words)"
                  required
                />
                <div
                  className="absolute right-3 bottom-2 text-xs text-gray-500 select-none"
                  style={{ pointerEvents: "none" }}
                >
                  {getWordCount(formData.description)} / {DESCRIPTION_WORD_LIMIT}
                </div>
                {errors.description && <p className="text-red-500 text-sm mt-2">{errors.description}</p>}
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                    <Calendar className="h-4 w-4 mr-2" /> Best Date to Call You *
                  </label>
                  <div className="relative">
                    <DatePicker
                      selected={formData.date ? new Date(formData.date) : null}
                      onChange={(date: Date | null) =>
                        setFormData(prev => ({
                          ...prev,
                          date: date ? date.toISOString().split('T')[0] : ''
                        }))
                      }
                      minDate={new Date()}
                      dateFormat="yyyy-MM-dd"
                      placeholderText="Select a date"
                      className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                        errors.date ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                  </div>
                  {errors.date && <p className="text-red-500 text-sm mt-2">{errors.date}</p>}
                </div>

                <div>
                  <label className="flex items-center text-sm font-semibold text-blue-600 mb-3">
                    <Clock className="h-4 w-4 mr-2" /> Best Time to Call You * (9AM–6PM IST)
                  </label>
                  <select
                    value={formData.time}
                    onChange={e => setFormData(prev => ({ ...prev, time: e.target.value }))}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      errors.time ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select time slot</option>
                    {availableTimeSlots.length > 0 ? (
                      availableTimeSlots.map(slot => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>
                        No time slots available
                      </option>
                    )}
                  </select>
                  {errors.time && <p className="text-red-500 text-sm mt-2">{errors.time}</p>}
                </div>
              </div>

              {submitError && (
                <div className="text-red-600 text-sm font-medium -mt-2">
                  {submitError}
                </div>
              )}

              <div className="text-center pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Spinner />
                      Booking Your Session...
                    </>
                  ) : (
                    'Book My Free Strategy Session'
                  )}
                </button>
                <p className="text-sm text-gray-500 mt-4">🔒 Your information is secure and will never be shared</p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookAuditPage;
