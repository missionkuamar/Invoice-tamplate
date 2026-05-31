// components/TemplateSelector.jsx
import React from 'react';
import { useApp } from '../App';

const templates = [
  {
    id: 'modern',
    name: 'Modern Minimal',
    description: 'Clean, contemporary design with bold headers',
    icon: 'fas fa-layer-group',
    preview: 'bg-gradient-to-br from-gray-50 to-white'
  },
  {
    id: 'corporate',
    name: 'Corporate Pro',
    description: 'Professional layout for business',
    icon: 'fas fa-building',
    preview: 'bg-blue-50'
  },
  {
    id: 'creative',
    name: 'Creative Studio',
    description: 'Artistic design for creative agencies',
    icon: 'fas fa-palette',
    preview: 'bg-pink-50'
  },
  {
    id: 'minimal',
    name: 'Ultra Minimal',
    description: 'Bare essential, clean typography',
    icon: 'fas fa-square',
    preview: 'bg-white'
  },
  {
    id: 'elegant',
    name: 'Elegant Classic',
    description: 'Sophisticated with vintage touches',
    icon: 'fas fa-crown',
    preview: 'bg-amber-50'
  },
  {
    id: 'tech',
    name: 'Tech Startup',
    description: 'Modern tech-focused design',
    icon: 'fas fa-microchip',
    preview: 'bg-purple-50'
  },
  {
    id: 'freelance',
    name: 'Freelancer',
    description: 'Perfect for individual creators',
    icon: 'fas fa-user-astronaut',
    preview: 'bg-green-50'
  },
  {
    id: 'luxury',
    name: 'Luxury Brand',
    description: 'Premium design for high-end services',
    icon: 'fas fa-gem',
    preview: 'bg-yellow-50'
  },
  {
    id: 'eco',
    name: 'Eco Friendly',
    description: 'Natural, earth-toned design',
    icon: 'fas fa-leaf',
    preview: 'bg-emerald-50'
  },
  {
    id: 'dark',
    name: 'Dark Mode Pro',
    description: 'Sleek dark theme for modern brands',
    icon: 'fas fa-moon',
    preview: 'bg-gray-800 text-white'
  }
];

const TemplateSelector = () => {
  const { currentTemplate, setCurrentTemplate } = useApp();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Choose Your Invoice Template
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map(template => (
          <div
            key={template.id}
            onClick={() => setCurrentTemplate(template.id)}
            className={`cursor-pointer rounded-xl overflow-hidden shadow-lg transition-all transform hover:scale-105 ${
              currentTemplate === template.id ? 'ring-4 ring-indigo-500 shadow-xl' : ''
            }`}
          >
            <div className={`${template.preview} p-6 h-48 flex items-center justify-center`}>
              <i className={`${template.icon} text-5xl ${template.id === 'dark' ? 'text-white' : 'text-gray-600'}`}></i>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4">
              <h3 className="font-bold text-lg mb-1">{template.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{template.description}</p>
              {currentTemplate === template.id && (
                <div className="mt-3 text-indigo-600 text-sm font-semibold">
                  <i className="fas fa-check-circle"></i> Selected
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;