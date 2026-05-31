// components/ThemeCustomizer.jsx
import React from 'react';
import { useApp } from '../App';

const ThemeCustomizer = () => {
  const { branding, setBranding } = useApp();

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBranding({ ...branding, logo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const fonts = ['Inter', 'Poppins', 'Roboto', 'Montserrat', 'Open Sans', 'Lato', 'Raleway', 'Playfair Display'];

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Brand Customization</h2>
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 space-y-8">
        {/* Logo Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Company Logo</label>
          <div className="flex items-center space-x-6">
            {branding.logo && (
              <img src={branding.logo} alt="Logo" className="h-20 w-20 object-contain border rounded p-2" />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="flex-1 px-3 py-2 border rounded-lg"
            />
            {branding.logo && (
              <button
                onClick={() => setBranding({ ...branding, logo: null })}
                className="text-red-500"
              >
                Remove
              </button>
            )}
          </div>
        </div>

        {/* Colors */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Primary Color</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={branding.primaryColor}
                onChange={e => setBranding({ ...branding, primaryColor: e.target.value })}
                className="w-16 h-10 border rounded"
              />
              <span className="text-sm">{branding.primaryColor}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Secondary Color</label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={branding.secondaryColor}
                onChange={e => setBranding({ ...branding, secondaryColor: e.target.value })}
                className="w-16 h-10 border rounded"
              />
              <span className="text-sm">{branding.secondaryColor}</span>
            </div>
          </div>
        </div>

        {/* Font Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Font Family</label>
          <select
            value={branding.fontFamily}
            onChange={e => setBranding({ ...branding, fontFamily: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
            style={{ fontFamily: branding.fontFamily }}
          >
            {fonts.map(font => (
              <option key={font} value={font} style={{ fontFamily: font }}>{font}</option>
            ))}
          </select>
        </div>

        {/* Company Name */}
        <div>
          <label className="block text-sm font-medium mb-2">Company Name (Brand)</label>
          <input
            type="text"
            value={branding.companyName}
            onChange={e => setBranding({ ...branding, companyName: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
            placeholder="Your Brand Name"
          />
        </div>

        {/* Live Preview */}
        <div className="border-t pt-6">
          <h3 className="font-semibold mb-4">Live Preview</h3>
          <div 
            className="p-6 rounded-lg border-2"
            style={{
              backgroundColor: branding.primaryColor + '10',
              borderColor: branding.primaryColor,
              fontFamily: branding.fontFamily
            }}
          >
            <div className="flex items-center space-x-4 mb-4">
              {branding.logo && (
                <img src={branding.logo} alt="logo" className="h-12 w-12 object-contain" />
              )}
              <h2 className="text-2xl font-bold" style={{ color: branding.primaryColor }}>
                {branding.companyName}
              </h2>
            </div>
            <p className="text-sm" style={{ color: branding.secondaryColor }}>
              This is how your brand will appear on invoices
            </p>
            <button 
              className="mt-4 px-4 py-2 rounded text-white transition"
              style={{ backgroundColor: branding.primaryColor }}
            >
              Sample Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomizer;