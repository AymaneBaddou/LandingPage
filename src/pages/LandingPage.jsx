import React, { useState, useEffect } from 'react';
import { CheckCircle, Lock } from 'lucide-react';

// ===== Sub-Component: InputField =====
const InputField = ({ type, name, placeholder, value, onChange }) => (
  <input
    type={type}
    name={name}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    required
    className="w-full bg-[#F8F9FA] border border-gray-200 text-gray-800 rounded-lg px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#386641] focus:bg-white transition-all placeholder:text-gray-400"
  />
);

// ===== Sub-Component: Badge =====
const Badge = ({ text }) => (
  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 text-sm shadow-sm backdrop-blur-sm">
    <CheckCircle size={16} className="text-[#D4AF37] flex-shrink-0" />
    <span className="font-medium">{text}</span>
  </div>
);

// ===== Main Component: LandingPage =====
const LandingPage = () => {
  useEffect(() => {
    // Load HubSpot form script
    const script = document.createElement('script');
    script.src = '//js-eu1.hsforms.net/forms/embed/v2.js';
    script.charset = 'utf-8';
    script.type = 'text/javascript';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId: '25719561',
          formId: "1e2644fa-9541-4667-b5d8-2dbf9ca7f858",
          region: 'eu1',
          target: '#hubspotForm',
        });
      }
    };

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 lg:p-12 text-white relative" style={{ fontFamily: 'Montserrat, sans-serif', backgroundImage: 'url(/background.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center space-y-12">
        
        {/* Header Area: Logo, Title, Subtitle */}
        <div className="flex flex-col items-center space-y-6 text-center">
          {/* Logo Placeholder */}
          <img src="/public/aui-logo.png" alt="AUI" className="h-30 w-auto object-contain" />
          {/* USER INSTRUCTION: Replace src path above with your actual AUI logo file */}

          {/* Main Title */}
          <h1 className="text-xl lg:text-2xl font-black" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}>
            Al Akhawayn University is now one step away
          </h1>
          {/* USER INSTRUCTION: Modify the h1 text to your preferred headline */}

          {/* Subtitle */}
          <p className="text-lg text-white">
            Fill this form to stay in touch
          </p>
          {/* USER INSTRUCTION: Modify the p text to your preferred subtitle */}
        </div>

        {/* HubSpot Registration Form Card */}
        <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-2xl text-gray-800 w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl font-black mb-2 text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}>Secure your spot</h2>
            <p className="text-gray-500 text-sm">Registration takes less than 30 seconds</p>
          </div>
          
          {/* HubSpot Form Container */}
          <div id="hubspotForm" className="space-y-4" />
          
          <div className="flex items-center justify-center gap-2 mt-6 text-xs text-gray-400">
            <Lock size={12} />
            <span>Your data remains strictly confidential</span>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-gray-400">
            Al Akhawayn University© 2026. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;