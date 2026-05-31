// components/InvoiceBuilder.jsx
import React, { useState } from 'react';
import { useApp } from '../App';
import InvoicePreview from './InvoicePreview';

const InvoiceBuilder = () => {
  const { invoiceData, setInvoiceData, saveCurrentInvoice } = useApp();
  const [activeSection, setActiveSection] = useState('details');

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      description: 'New Service',
      quantity: 1,
      rate: 0,
      amount: 0
    };
    setInvoiceData({ ...invoiceData, items: [...invoiceData.items, newItem] });
  };

  const removeItem = (id) => {
    setInvoiceData({
      ...invoiceData,
      items: invoiceData.items.filter(item => item.id !== id)
    });
  };

  const updateItem = (id, field, value) => {
    const updatedItems = invoiceData.items.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          updated.amount = updated.quantity * updated.rate;
        }
        return updated;
      }
      return item;
    });
    setInvoiceData({ ...invoiceData, items: updatedItems });
  };

  const calculateSubtotal = () => {
    return invoiceData.items.reduce((sum, item) => sum + item.amount, 0);
  };

  const calculateTotal = () => {
    let total = calculateSubtotal();
    total = total + (total * invoiceData.tax / 100);
    total = total - invoiceData.discount;
    total = total + invoiceData.shipping;
    return total;
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Form Section */}
      <div className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex space-x-4 mb-6 border-b pb-4">
            {['details', 'items', 'notes'].map(section => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`px-4 py-2 rounded-lg transition ${
                  activeSection === section 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100'
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>

          {activeSection === 'details' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Invoice #</label>
                  <input
                    type="text"
                    value={invoiceData.invoiceNumber}
                    onChange={e => setInvoiceData({...invoiceData, invoiceNumber: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <input
                    type="date"
                    value={invoiceData.date}
                    onChange={e => setInvoiceData({...invoiceData, date: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Due Date</label>
                  <input
                    type="date"
                    value={invoiceData.dueDate}
                    onChange={e => setInvoiceData({...invoiceData, dueDate: e.target.value})}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">From (Your Company)</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={invoiceData.fromCompany.name}
                    onChange={e => setInvoiceData({
                      ...invoiceData,
                      fromCompany: {...invoiceData.fromCompany, name: e.target.value}
                    })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={invoiceData.fromCompany.email}
                    onChange={e => setInvoiceData({
                      ...invoiceData,
                      fromCompany: {...invoiceData.fromCompany, email: e.target.value}
                    })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                  <textarea
                    placeholder="Address"
                    value={invoiceData.fromCompany.address}
                    onChange={e => setInvoiceData({
                      ...invoiceData,
                      fromCompany: {...invoiceData.fromCompany, address: e.target.value}
                    })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                    rows="2"
                  />
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">To (Client)</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Client Name"
                    value={invoiceData.toClient.name}
                    onChange={e => setInvoiceData({
                      ...invoiceData,
                      toClient: {...invoiceData.toClient, name: e.target.value}
                    })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={invoiceData.toClient.email}
                    onChange={e => setInvoiceData({
                      ...invoiceData,
                      toClient: {...invoiceData.toClient, email: e.target.value}
                    })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                  />
                  <textarea
                    placeholder="Address"
                    value={invoiceData.toClient.address}
                    onChange={e => setInvoiceData({
                      ...invoiceData,
                      toClient: {...invoiceData.toClient, address: e.target.value}
                    })}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                    rows="2"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'items' && (
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-4 py-2 text-left">Description</th>
                      <th className="px-4 py-2 text-left">Qty</th>
                      <th className="px-4 py-2 text-left">Rate</th>
                      <th className="px-4 py-2 text-left">Amount</th>
                      <th className="px-4 py-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceData.items.map(item => (
                      <tr key={item.id} className="border-b">
                        <td className="px-4 py-2">
                          <input
                            type="text"
                            value={item.description}
                            onChange={e => updateItem(item.id, 'description', e.target.value)}
                            className="w-full px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={e => updateItem(item.id, 'quantity', parseFloat(e.target.value))}
                            className="w-20 px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="number"
                            value={item.rate}
                            onChange={e => updateItem(item.id, 'rate', parseFloat(e.target.value))}
                            className="w-24 px-2 py-1 border rounded"
                          />
                        </td>
                        <td className="px-4 py-2">${item.amount.toFixed(2)}</td>
                        <td className="px-4 py-2">
                          <button onClick={() => removeItem(item.id)} className="text-red-500">
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button onClick={addItem} className="text-indigo-600 hover:text-indigo-700">
                <i className="fas fa-plus"></i> Add Item
              </button>

              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between items-center">
                  <span>Tax (%)</span>
                  <input
                    type="number"
                    value={invoiceData.tax}
                    onChange={e => setInvoiceData({...invoiceData, tax: parseFloat(e.target.value)})}
                    className="w-24 px-3 py-1 border rounded"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span>Discount</span>
                  <input
                    type="number"
                    value={invoiceData.discount}
                    onChange={e => setInvoiceData({...invoiceData, discount: parseFloat(e.target.value)})}
                    className="w-24 px-3 py-1 border rounded"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span>Shipping</span>
                  <input
                    type="number"
                    value={invoiceData.shipping}
                    onChange={e => setInvoiceData({...invoiceData, shipping: parseFloat(e.target.value)})}
                    className="w-24 px-3 py-1 border rounded"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notes' && (
            <div>
              <label className="block text-sm font-medium mb-2">Notes/Terms</label>
              <textarea
                rows="4"
                value={invoiceData.notes}
                onChange={e => setInvoiceData({...invoiceData, notes: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                placeholder="Payment terms, thank you note, etc."
              />
            </div>
          )}

          <div className="mt-6 flex space-x-4">
            <button
              onClick={saveCurrentInvoice}
              className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              <i className="fas fa-save"></i> Save Invoice
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
            >
              <i className="fas fa-print"></i> Print/PDF
            </button>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div>
        <InvoicePreview />
      </div>
    </div>
  );
};

export default InvoiceBuilder;