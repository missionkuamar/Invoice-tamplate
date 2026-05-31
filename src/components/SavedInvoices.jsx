// components/SavedInvoices.jsx
import React from 'react';
import { useApp } from '../App';

const SavedInvoices = () => {
  const { savedInvoices, setSavedInvoices, setInvoiceData, setCurrentTemplate, setCurrentView, branding } = useApp();

  const loadInvoice = (invoice) => {
    setInvoiceData(invoice);
    setCurrentTemplate(invoice.template);
    setCurrentView('builder');
  };

  const deleteInvoice = (id) => {
    if (confirm('Delete this invoice?')) {
      setSavedInvoices(savedInvoices.filter(inv => inv.id !== id));
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-center">Saved Invoices</h2>
      {savedInvoices.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl">
          <i className="fas fa-inbox text-6xl text-gray-400 mb-4"></i>
          <p className="text-gray-500">No saved invoices yet. Create your first invoice!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {savedInvoices.map(invoice => (
            <div key={invoice.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">Invoice #{invoice.invoiceNumber}</h3>
                  <p className="text-sm text-gray-600">Client: {invoice.toClient.name}</p>
                  <p className="text-sm text-gray-600">Created: {new Date(invoice.createdAt).toLocaleDateString()}</p>
                  <span className="inline-block mt-2 px-2 py-1 text-xs rounded" style={{ backgroundColor: branding.primaryColor + '20', color: branding.primaryColor }}>
                    {invoice.template} template
                  </span>
                </div>
                <div className="space-x-2">
                  <button onClick={() => loadInvoice(invoice)} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                    <i className="fas fa-edit"></i> Edit
                  </button>
                  <button onClick={() => deleteInvoice(invoice.id)} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                    <i className="fas fa-trash"></i> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedInvoices;