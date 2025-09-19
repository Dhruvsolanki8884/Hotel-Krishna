import React from "react";
import { useState } from "react";

export default function HotelContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[+]?[\d\s\-()]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);

        // Show success alert with detailed message
        alert(`🎉 SUCCESS! 🎉

Dear ${formData.fullName},

Thank you for contacting Hotel Krishna!

✅ Your message has been received successfully
✅ We will respond within 24 hours
✅ A confirmation email has been sent to: ${formData.email}
✅ Our team will contact you at: ${formData.phone}

Subject: "${formData.subject}"

We appreciate your interest in Hotel Krishna and look forward to serving you!

Best regards,
Hotel Krishna Team
BhagvanBhai Zala - Owner`);

        // Reset form
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      }, 1000);
    } else {
      // Show validation error alert
      alert(`❌ FORM VALIDATION ERROR ❌

Please correct the following issues:

${Object.values(errors)
  .map((error) => `• ${error}`)
  .join("\n")}

Please fill out all required fields correctly and try again.`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Container with Enhanced Shadow */}
        <div className="bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.01] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Get in Touch Section */}
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8 lg:p-12 text-white shadow-2xl hover:shadow-3xl transition-all duration-300">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 animate-pulse">
                Get in Touch
              </h2>

              {/* Owner Info */}
              <div className="mb-8 p-4 bg-white bg-opacity-10 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-opacity-20">
                <h3 className="text-xl font-semibold mb-2  text-gray-900">
                  Owner
                </h3>
                <p className="text-lg font-medium  text-indigo-400">
                  BhagvanBhai Zala
                </p>
              </div>

              {/* Address */}
              <div className="mb-6 flex items-start space-x-4 p-4 bg-white bg-opacity-10 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-opacity-20">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">Address</h4>
                  <p className="leading-relaxed  text-gray-800">
                    Hotel Krishna
                    <br />
                    SOMNATH, DIV HIGH WAY,VILL,
                    <br />
                    Sonariya,Veraval,Gujarat 362265
                  </p>
                  <p className="text-sm  text-gray-800 opacity-80 mt-2">
                    Prime location in the heart of the city
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="mb-6 flex items-start space-x-4 p-4 bg-white bg-opacity-10 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-opacity-20">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-2  text-gray-900">Phone</h4>
                  <p className="mb-1  text-gray-800">+91 7575898884</p>
                  <p className=" text-gray-800">+91 99876 54321</p>
                  <p className="text-sm  text-gray-800 opacity-80 mt-2">
                    Available 24/7 for bookings and inquiries
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="mb-6 flex items-start space-x-4 p-4 bg-white bg-opacity-10 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-opacity-20">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-2  text-gray-900">Email</h4>
                  <p className=" text-gray-800">hotelkrishna75@gmail.com</p>
                  <p className="text-sm  text-gray-800 opacity-80 mt-2">
                    Quick response within 2-4 hours
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="mb-8 flex items-start space-x-4 p-4 bg-white bg-opacity-10 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-opacity-20">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                    <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-2  text-gray-900">
                    Opening Hours
                  </h4>
                  <p className=" text-gray-800">
                    Open Daily: 10:00 AM – 11:50 PM
                  </p>
                  <p className="text-sm  text-gray-800 opacity-80 mt-2">
                    Reception desk always available for assistance
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div className="p-4 bg-white bg-opacity-10 rounded-2xl backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-opacity-20">
                <h4 className="font-semibold mb-4  text-gray-900">Follow Us</h4>
                <div className="flex flex-wrap gap-3">
                  {/* Facebook */}
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-110 hover:bg-blue-700">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </div>

                  {/* Instagram */}
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-110">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.017 0C8.396 0 7.929.01 7.712.058 4.901.208 2.775 2.334 2.625 5.145 2.576 5.362 2.565 5.829 2.565 9.45v5.099c0 3.621.011 4.088.06 4.305.15 2.811 2.276 4.937 5.087 5.087.217.049.684.06 4.305.06h5.099c3.621 0 4.088-.011 4.305-.06 2.811-.15 4.937-2.276 5.087-5.087.049-.217.06-.684.06-4.305V9.45c0-3.621-.011-4.088-.06-4.305C21.358 2.334 19.232.208 16.421.058 16.204.01 15.737 0 12.116 0h-.099zm-.717 1.442h.718c3.4 0 3.799.007 4.017.051 1.991.09 3.257 1.356 3.347 3.347.044.218.051.617.051 4.017 0 3.4-.007 3.799-.051 4.017-.09 1.991-1.356 3.257-3.347 3.347-.218.044-.617.051-4.017.051-3.4 0-3.799-.007-4.017-.051-1.991-.09-3.257-1.356-3.347-3.347-.044-.218-.051-.617-.051-4.017 0-3.4.007-3.799.051-4.017.09-1.991 1.356-3.257 3.347-3.347.218-.044.617-.051 4.017-.051zm7.229 1.442a.79.79 0 1 0 0 1.58.79.79 0 0 0 0-1.58zM12 5.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm0 1.442a5.058 5.058 0 1 1 0 10.116 5.058 5.058 0 0 1 0-10.116z" />
                    </svg>
                  </div>

                  {/* Twitter/X */}
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-110 hover:bg-gray-800">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </div>

                  {/* Google */}
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-110 hover:bg-red-600">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  </div>

                  {/* YouTube */}
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-110 hover:bg-red-700">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Send us a Message Section */}
            <div className="p-8 lg:p-12 shadow-2xl hover:shadow-3xl transition-all duration-300">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-8 animate-pulse">
                Send us a Message
              </h2>

              <div className="space-y-6">
                {/* Full Name */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-300 shadow-lg hover:shadow-xl ${
                      errors.fullName
                        ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
                        : "border-gray-300 bg-gray-50 focus:border-indigo-500 hover:border-indigo-300"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">❌</span> {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-300 shadow-lg hover:shadow-xl ${
                      errors.email
                        ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
                        : "border-gray-300 bg-gray-50 focus:border-indigo-500 hover:border-indigo-300"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">❌</span> {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number (+91 7575898884)"
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-300 shadow-lg hover:shadow-xl ${
                      errors.phone
                        ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
                        : "border-gray-300 bg-gray-50 focus:border-indigo-500 hover:border-indigo-300"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">❌</span> {errors.phone}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What is this regarding?"
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-300 shadow-lg hover:shadow-xl ${
                      errors.subject
                        ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
                        : "border-gray-300 bg-gray-50 focus:border-indigo-500 hover:border-indigo-300"
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">❌</span> {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Tell us more about your inquiry... (minimum 10 characters)"
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-300 resize-none shadow-lg hover:shadow-xl ${
                      errors.message
                        ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
                        : "border-gray-300 bg-gray-50 focus:border-indigo-500 hover:border-indigo-300"
                    }`}
                  />
                  <div className="mt-1 text-xs text-gray-500 text-right">
                    {formData.message.length}/10 minimum characters
                  </div>
                  {errors.message && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <span className="mr-1">❌</span> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform transition-all duration-300 ${
                    isSubmitting
                      ? "bg-gray-400 text-white cursor-not-allowed"
                      : "bg-gradient-to-r from-red-600 via-red-700 to-pink-600 text-white hover:from-red-700 hover:via-red-800 hover:to-pink-700 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-200"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending Message...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <span>Send Message</span>
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                      </svg>
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
