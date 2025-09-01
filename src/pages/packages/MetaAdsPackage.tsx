import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Target,
  TrendingUp,
  Users,
  BarChart,
  CheckCircle,
  Phone,
  Mail,
  Globe,
  Calendar,
  Clock,
} from "lucide-react";

const TODAY = "2025-08-30";
const CURRENT_HOUR = 12;
const CURRENT_MINUTE = 0;
const FORMSPARK_ID = "mnXRti00P";

// Generate 30-min time slots from 9:00 AM to 8:00 PM
function getAvailableTimeSlots(callDate) {
  const slots = [];
  for (let h = 9; h <= 20; h++) {
    for (let m of [0, 30]) {
      let hourDisplay = h;
      let ampm = "AM";
      if (h === 12) ampm = "PM";
      else if (h > 12) {
        hourDisplay = h - 12;
        ampm = "PM";
      }
      const label =
        hourDisplay.toString().padStart(2, "0") +
        ":" +
        (m === 0 ? "00" : "30") +
        " " +
        ampm;
      // For today, skip past slots
      if (callDate === TODAY) {
        if (h < CURRENT_HOUR) continue;
        if (h === CURRENT_HOUR && m < CURRENT_MINUTE) continue;
      }
      slots.push(label);
    }
  }
  return slots;
}

export default function MetaAdsPackage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    workedWith: "",
    budget: "",
    description: "",
    callDate: "",
    callTime: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: value,
      ...(name === "callDate"
        ? {
            callTime: "",
          }
        : {}),
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phone.match(/^[0-9]{10}$/)) errs.phone = "Enter valid 10 digit number";
    if (!form.email.match(/^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/)) errs.email = "Enter valid email";
    if (!form.workedWith) errs.workedWith = "Select an option";
    if (!form.budget.trim()) errs.budget = "Monthly budget required";
    if (!form.description.trim()) errs.description = "Please describe your need";
    if (!form.callDate) errs.callDate = "Pick a best date";
    if (!form.callTime) errs.callTime = "Pick a best time";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setSubmitError("");
    if (Object.keys(errs).length === 0) {
      setSubmitting(true);
      try {
        const response = await fetch(
          `https://submit-form.com/${FORMSPARK_ID}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json",
            },
            body: JSON.stringify({
              ...form,
              formType: "Meta Ads Lead Form",
              source: "Apex Media Website",
              submittedAt: new Date().toISOString(),
            }),
          }
        );
        if (response.ok) {
          setSubmitted(true);
        } else {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
      } catch {
        setSubmitError("Failed to submit form. Please try again or contact us directly.");
      } finally {
        setSubmitting(false);
      }
    }
  }

  // Dynamic time slots for the selected date
  const availableTimeSlots =
    form.callDate !== ""
      ? getAvailableTimeSlots(form.callDate)
      : [];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              type="button"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back
            </button>
            <h1 className="text-xl font-semibold text-gray-900">Meta Ads Lead Form</h1>
            <div className="w-16"></div>
          </div>
        </div>
      </header>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Target className="h-16 w-16 mx-auto mb-6 text-white/90" />
          <h2 className="text-4xl font-bold mb-4">Ready to Scale Fast With Meta Ads?</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Fill out the form—start your journey to profitable campaigns and exponential growth.
          </p>
        </div>
      </section>
      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
          Why Work With Apex Media?
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <TrendingUp className="h-10 w-10 text-blue-500 mx-auto mb-4" />
            <h4 className="font-semibold mb-2 text-gray-900">ROI Optimization</h4>
            <p className="text-gray-600 text-sm">Maximize every rupee you spend—no inefficient spend.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Users className="h-10 w-10 text-green-500 mx-auto mb-4" />
            <h4 className="font-semibold mb-2 text-gray-900">Precise Targeting</h4>
            <p className="text-gray-600 text-sm">Hyper-focus on your ideal buyer, not wasted eyeballs.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <BarChart className="h-10 w-10 text-purple-500 mx-auto mb-4" />
            <h4 className="font-semibold mb-2 text-gray-900">Real-time Analytics</h4>
            <p className="text-gray-600 text-sm">Track results, prove ROI, scale with confidence.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <CheckCircle className="h-10 w-10 text-pink-500 mx-auto mb-4" />
            <h4 className="font-semibold mb-2 text-gray-900">Proven Results</h4>
            <p className="text-gray-600 text-sm">Brands trust Apex Media to scale—now it's your turn.</p>
          </div>
        </div>
        {/* Lead Form Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-gray-900 text-center">
            Book Your Growth Call
          </h3>
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-green-600 mb-2">Thank You!</h4>
              <p className="text-gray-600 mb-4">
                Submission received. Our team will call you at your selected time.
              </p>
              <div className="bg-green-50 rounded-lg p-4 mt-4">
                <p className="text-sm text-green-700">
                  <strong>Next Steps:</strong> Watch for confirmation, and expect our call on {form.callDate} at {form.callTime}.
                </p>
              </div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Full Name<span className="text-pink-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  autoComplete="off"
                  disabled={submitting}
                />
                {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Phone Number<span className="text-pink-500">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10 digit mobile number"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  autoComplete="off"
                  maxLength={10}
                  disabled={submitting}
                />
                {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Email Address<span className="text-pink-500">*</span></label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  autoComplete="off"
                  disabled={submitting}
                />
                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Worked with an agency before?<span className="text-pink-500">*</span></label>
                <select
                  name="workedWith"
                  value={form.workedWith}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  disabled={submitting}
                >
                  <option value="">Select</option>
                  <option value="No">No, never</option>
                  <option value="Yes">Yes, in past</option>
                </select>
                {errors.workedWith && <p className="text-red-600 text-xs mt-1">{errors.workedWith}</p>}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Monthly Budget<span className="text-pink-500">*</span></label>
                <input
                  type="text"
                  name="budget"
                  placeholder="E.g. ₹25,000"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  disabled={submitting}
                />
                {errors.budget && <p className="text-red-600 text-xs mt-1">{errors.budget}</p>}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Describe what you are looking for<span className="text-pink-500">*</span></label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  rows={3}
                  disabled={submitting}
                />
                {errors.description && <p className="text-red-600 text-xs mt-1">{errors.description}</p>}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Best Date to Call You<span className="text-pink-500">*</span></label>
                <label className="relative block cursor-pointer">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-pink-500 pointer-events-none z-10" />
                  <input
                    type="date"
                    name="callDate"
                    min={TODAY}
                    value={form.callDate}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-pink-500 focus:border-transparent cursor-pointer"
                    disabled={submitting}
                    style={{
                      colorScheme: "light",
                      WebkitAppearance: "none",
                      MozAppearance: "textfield",
                    }}
                  />
                </label>
                {errors.callDate && (<p className="text-red-600 text-xs mt-1">{errors.callDate}</p>)}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Best Time to Call You<span className="text-pink-500">*</span></label>
                <label className="relative block cursor-pointer">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-pink-500 pointer-events-none z-10" />
                  <select
                    name="callTime"
                    value={form.callTime}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    disabled={submitting || !form.callDate}
                  >
                    <option value="">--:-- --</option>
                    {getAvailableTimeSlots(form.callDate).map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </label>
                {errors.callTime && (<p className="text-red-600 text-xs mt-1">{errors.callTime}</p>)}
                {form.callDate === TODAY && getAvailableTimeSlots(form.callDate).length === 0 &&
                  <p className="text-amber-600 text-xs mt-1">
                    No more slots available today. Please select a future date.
                  </p>}
              </div>
              {submitError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-red-700 text-sm">{submitError}</p>
                </div>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-6 mt-2 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
              >
                {submitting ? "Submitting..." : "Book My Call"}
              </button>
            </form>
          )}
        </div>
        <div className="bg-white rounded-xl shadow-lg p-8 text-center mt-8">
          <h3 className="text-2xl font-bold mb-4 text-gray-900">Have Questions?</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href="tel:+911234567890"
              className="flex items-center text-gray-700 hover:text-pink-600 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              +91 12345 67890
            </a>
            <a
              href="mailto:hello@apexmedia.com"
              className="flex items-center text-gray-700 hover:text-pink-600 transition-colors"
            >
              <Mail className="h-5 w-5 mr-2" />
              hello@apexmedia.com
            </a>
            <a
              href="https://apexmedia.com"
              className="flex items-center text-gray-700 hover:text-pink-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe className="h-5 w-5 mr-2" />
              apexmedia.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
