import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, Calendar, CheckCircle, Clock, Plus, X, Edit2, Save, Trash2, TrendingUp, Briefcase } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { mockData } from '../data/mockData';
import toast from 'react-hot-toast';

const Collaborations = () => {
  const { currentTheme, themes } = useContext(ThemeContext);
  const [collabs, setCollabs] = useState(mockData.collaborations);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newCollab, setNewCollab] = useState({ brand: '', campaign: '', status: 'pending', earnings: 0, date: '', deliverables: 1 });

  const totalEarnings = collabs.reduce((sum, c) => sum + c.earnings, 0);
  const activeCollabs = collabs.filter(c => c.status === 'active').length;
  const completedCollabs = collabs.filter(c => c.status === 'completed').length;

  const handleAddCollab = () => {
    setCollabs([{ ...newCollab, id: Date.now(), completed: 0 }, ...collabs]);
    setShowModal(false);
    setNewCollab({ brand: '', campaign: '', status: 'pending', earnings: 0, date: '', deliverables: 1 });
    toast.success('Collaboration added!');
  };

  const handleDeleteCollab = (id) => {
    setCollabs(collabs.filter(c => c.id !== id));
    toast.success('Collaboration deleted');
  };

  const handleEditCollab = (collab) => {
    setEditingId(collab.id);
    setNewCollab(collab);
  };

  const handleSaveEdit = () => {
    setCollabs(collabs.map(c => c.id === editingId ? { ...newCollab, id: editingId } : c));
    setEditingId(null);
    setNewCollab({ brand: '', campaign: '', status: 'pending', earnings: 0, date: '', deliverables: 1 });
    toast.success('Collaboration updated!');
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'completed': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold">🤝 Brand Collaborations</h2>
          <p className="text-gray-500 dark:text-gray-400">Manage your partnerships and sponsorships</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg flex items-center gap-2 hover:shadow-lg transition"
        >
          <Plus className="w-4 h-4" />
          New Collaboration
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <DollarSign className="w-6 h-6 text-green-600 mb-2" />
          <p className="text-2xl font-bold">${totalEarnings.toLocaleString()}</p>
          <p className="text-sm text-gray-500">Total Earnings</p>
        </motion.div>
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <Briefcase className="w-6 h-6 text-blue-600 mb-2" />
          <p className="text-2xl font-bold">{activeCollabs}</p>
          <p className="text-sm text-gray-500">Active Campaigns</p>
        </motion.div>
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <CheckCircle className="w-6 h-6 text-purple-600 mb-2" />
          <p className="text-2xl font-bold">{completedCollabs}</p>
          <p className="text-sm text-gray-500">Completed</p>
        </motion.div>
        <motion.div whileHover={{ y: -5 }} className={`glass-card rounded-xl p-4 ${themes[currentTheme].card}`}>
          <TrendingUp className="w-6 h-6 text-orange-600 mb-2" />
          <p className="text-2xl font-bold">+45%</p>
          <p className="text-sm text-gray-500">Revenue Growth</p>
        </motion.div>
      </div>

      {/* Table */}
      <div className={`glass-card rounded-xl overflow-hidden ${themes[currentTheme].card}`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800/50 border-b dark:border-gray-700">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-semibold">Brand</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Campaign</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Status</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Earnings</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Progress</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Date</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {collabs.map((collab) => (
                <tr key={collab.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                  <td className="px-6 py-4 font-medium">
                    {editingId === collab.id ? (
                      <input value={newCollab.brand} onChange={(e) => setNewCollab({ ...newCollab, brand: e.target.value })} className="border rounded px-2 py-1 dark:bg-gray-800" />
                    ) : collab.brand}
                  </td>
                  <td className="px-6 py-4">
                    {editingId === collab.id ? (
                      <input value={newCollab.campaign} onChange={(e) => setNewCollab({ ...newCollab, campaign: e.target.value })} className="border rounded px-2 py-1 dark:bg-gray-800" />
                    ) : collab.campaign}
                  </td>
                  <td className="px-6 py-4">
                    {editingId === collab.id ? (
                      <select value={newCollab.status} onChange={(e) => setNewCollab({ ...newCollab, status: e.target.value })} className="border rounded px-2 py-1 dark:bg-gray-800">
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                      </select>
                    ) : (
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(collab.status)}`}>{collab.status}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {editingId === collab.id ? (
                      <input type="number" value={newCollab.earnings} onChange={(e) => setNewCollab({ ...newCollab, earnings: parseInt(e.target.value) })} className="border rounded px-2 py-1 w-24 dark:bg-gray-800" />
                    ) : `$${collab.earnings.toLocaleString()}`}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full" style={{ width: `${(collab.completed / collab.deliverables) * 100}%` }}></div>
                      </div>
                      <span className="text-xs">{collab.completed}/{collab.deliverables}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{collab.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {editingId === collab.id ? (
                        <button onClick={handleSaveEdit} className="text-green-600 hover:text-green-700"><Save className="w-4 h-4" /></button>
                      ) : (
                        <button onClick={() => handleEditCollab(collab)} className="text-blue-600 hover:text-blue-700"><Edit2 className="w-4 h-4" /></button>
                      )}
                      <button onClick={() => handleDeleteCollab(collab.id)} className="text-red-600 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tips */}
      <div className={`glass-card rounded-xl p-6 ${themes[currentTheme].card}`}>
        <h3 className="text-lg font-semibold mb-3">💡 Pro Tips for Brand Collaborations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-medium">Always Disclose Partnerships</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Use #ad or #sponsored</p>
            </div>
          </div>
          <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-medium">Track Deliverables</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Use content calendar</p>
            </div>
          </div>
          <div className="flex items-start gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <DollarSign className="w-5 h-5 text-purple-600 mt-0.5" />
            <div>
              <p className="font-medium">Know Your Worth</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">$50-100 per 10k followers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }} className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-xl font-bold mb-4">New Brand Collaboration</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Brand Name" value={newCollab.brand} onChange={(e) => setNewCollab({ ...newCollab, brand: e.target.value })} className="w-full px-3 py-2 border rounded-lg dark:bg-gray-900" />
                <input type="text" placeholder="Campaign Name" value={newCollab.campaign} onChange={(e) => setNewCollab({ ...newCollab, campaign: e.target.value })} className="w-full px-3 py-2 border rounded-lg dark:bg-gray-900" />
                <select value={newCollab.status} onChange={(e) => setNewCollab({ ...newCollab, status: e.target.value })} className="w-full px-3 py-2 border rounded-lg dark:bg-gray-900">
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
                <input type="number" placeholder="Earnings ($)" value={newCollab.earnings} onChange={(e) => setNewCollab({ ...newCollab, earnings: parseInt(e.target.value) })} className="w-full px-3 py-2 border rounded-lg dark:bg-gray-900" />
                <input type="number" placeholder="Deliverables" value={newCollab.deliverables} onChange={(e) => setNewCollab({ ...newCollab, deliverables: parseInt(e.target.value) })} className="w-full px-3 py-2 border rounded-lg dark:bg-gray-900" />
                <input type="date" value={newCollab.date} onChange={(e) => setNewCollab({ ...newCollab, date: e.target.value })} className="w-full px-3 py-2 border rounded-lg dark:bg-gray-900" />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleAddCollab} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg">Add</button>
                <button onClick={() => setShowModal(false)} className="flex-1 border py-2 rounded-lg">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Collaborations;