// App.jsx
import React, { useState, useEffect, createContext, useContext } from 'react';
import InvoiceBuilder from './components/InvoiceBuilder';
import TemplateSelector from './components/TemplateSelector';
import ThemeCustomizer from './components/ThemeCustomizer';
import InvoicePreview from './components/InvoicePreview';
import SavedInvoices from './components/SavedInvoices';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

const App = () => {
  const [currentView, setCurrentView] = useState('builder'); // builder, templates, themes, saved
  const [currentTemplate, setCurrentTemplate] = useState('modern');
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0],
    fromCompany: {
      name: 'Your Company Name',
      email: 'company@example.com',
      phone: '+1 234 567 8900',
      address: '123 Business St, New York, NY 10001'
    },
    toClient: {
      name: 'Client Name',
      email: 'client@example.com',
      phone: '+1 987 654 3210',
      address: '456 Client Ave, Los Angeles, CA 90001'
    },
    items: [
      { id: 1, description: 'Web Development Service', quantity: 1, rate: 500, amount: 500 },
      { id: 2, description: 'UI/UX Design', quantity: 2, rate: 300, amount: 600 }
    ],
    notes: 'Thank you for your business!',
    tax: 10,
    discount: 0,
    shipping: 0
  });
  
  const [branding, setBranding] = useState(() => {
    const saved = localStorage.getItem('invoice-branding');
    return saved ? JSON.parse(saved) : {
      logo: null,
      primaryColor: '#6366f1',
      secondaryColor: '#8b5cf6',
      fontFamily: 'Inter',
      companyName: 'InvoicePro SaaS'
    };
  });
  
  const [savedInvoices, setSavedInvoices] = useState(() => {
    const saved = localStorage.getItem('saved-invoices');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('invoice-branding', JSON.stringify(branding));
  }, [branding]);

  useEffect(() => {
    localStorage.setItem('saved-invoices', JSON.stringify(savedInvoices));
  }, [savedInvoices]);

  const saveCurrentInvoice = () => {
    const newInvoice = {
      id: Date.now(),
      ...invoiceData,
      template: currentTemplate,
      branding: branding,
      createdAt: new Date().toISOString()
    };
    setSavedInvoices([newInvoice, ...savedInvoices]);
    alert('Invoice saved successfully!');
  };

  return (
    <AppContext.Provider value={{
      currentTemplate, setCurrentTemplate,
      invoiceData, setInvoiceData,
      branding, setBranding,
      savedInvoices, setSavedInvoices,
      saveCurrentInvoice,
      currentView, setCurrentView
    }}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        {/* Navigation Header */}
        <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  InvoicePro SaaS
                </h1>
                <div className="hidden md:flex space-x-4">
                  {['builder', 'templates', 'themes', 'saved'].map(view => (
                    <button
                      key={view}
                      onClick={() => setCurrentView(view)}
                      className={`px-4 py-2 rounded-lg transition-all ${
                        currentView === view 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {view.charAt(0).toUpperCase() + view.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {currentView === 'builder' && <InvoiceBuilder />}
          {currentView === 'templates' && <TemplateSelector />}
          {currentView === 'themes' && <ThemeCustomizer />}
          {currentView === 'saved' && <SavedInvoices />}
        </div>
      </div>
    </AppContext.Provider>
  );
};

// Theme Toggle Component
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');
  
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);
  
  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
    >
      {isDark ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
    </button>
  );
};

export default App;