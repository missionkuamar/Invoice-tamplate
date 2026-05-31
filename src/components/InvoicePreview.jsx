// components/InvoicePreview.jsx
import React from 'react';
import { useApp } from '../App';

const InvoicePreview = () => {
  const { currentTemplate, invoiceData, branding } = useApp();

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

  const templates = {
    modern: () => (
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="p-8" style={{ fontFamily: branding.fontFamily }}>
          <div className="border-b-4 pb-6 mb-6" style={{ borderColor: branding.primaryColor }}>
            <div className="flex justify-between items-start">
              <div>
                {branding.logo && <img src={branding.logo} alt="Logo" className="h-16 mb-4" />}
                <h1 className="text-3xl font-bold" style={{ color: branding.primaryColor }}>INVOICE</h1>
              </div>
              <div className="text-right">
                <p className="text-sm">#{invoiceData.invoiceNumber}</p>
                <p className="text-sm">Date: {invoiceData.date}</p>
                <p className="text-sm">Due: {invoiceData.dueDate}</p>
              </div>
            </div>
          </div>
          {/* Rest of modern template - similar structure to others */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div><h3 className="font-bold mb-2">From:</h3><p>{invoiceData.fromCompany.name}<br/>{invoiceData.fromCompany.email}<br/>{invoiceData.fromCompany.address}</p></div>
            <div><h3 className="font-bold mb-2">To:</h3><p>{invoiceData.toClient.name}<br/>{invoiceData.toClient.email}<br/>{invoiceData.toClient.address}</p></div>
          </div>
          <table className="w-full mb-8">
            <thead style={{ backgroundColor: branding.primaryColor + '20' }}>
              <tr><th className="p-3 text-left">Item</th><th className="p-3 text-right">Qty</th><th className="p-3 text-right">Rate</th><th className="p-3 text-right">Amount</th></tr>
            </thead>
            <tbody>
              {invoiceData.items.map(item => (<tr key={item.id}><td className="p-3">{item.description}</td><td className="p-3 text-right">{item.quantity}</td><td className="p-3 text-right">${item.rate}</td><td className="p-3 text-right">${item.amount.toFixed(2)}</td></tr>))}
            </tbody>
          </table>
          <div className="border-t pt-4">
            <div className="flex justify-end"><div className="w-64 space-y-2"><div className="flex justify-between"><span>Subtotal:</span><span>${calculateSubtotal().toFixed(2)}</span></div><div className="flex justify-between"><span>Tax ({invoiceData.tax}%):</span><span>${(calculateSubtotal() * invoiceData.tax / 100).toFixed(2)}</span></div><div className="flex justify-between"><span>Discount:</span><span>-${invoiceData.discount.toFixed(2)}</span></div><div className="flex justify-between"><span>Shipping:</span><span>${invoiceData.shipping.toFixed(2)}</span></div><div className="flex justify-between font-bold text-lg" style={{ color: branding.primaryColor }}><span>Total:</span><span>${calculateTotal().toFixed(2)}</span></div></div></div>
          </div>
          <div className="mt-8 p-4 rounded" style={{ backgroundColor: branding.primaryColor + '10' }}><p className="text-sm">{invoiceData.notes}</p></div>
        </div>
      </div>
    ),
    corporate: () => (<div>Corporate Template Preview</div>),
    creative: () => (<div>Creative Template Preview</div>),
    minimal: () => (<div>Minimal Template Preview</div>),
    elegant: () => (<div>Elegant Template Preview</div>),
    tech: () => (<div>Tech Template Preview</div>),
    freelance: () => (<div>Freelance Template Preview</div>),
    luxury: () => (<div>Luxury Template Preview</div>),
    eco: () => (<div>Eco Template Preview</div>),
    dark: () => (<div>Dark Template Preview</div>)
  };

  const TemplateComponent = templates[currentTemplate] || templates.modern;
  return <TemplateComponent />;
};

export default InvoicePreview;