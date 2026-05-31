// src/pages/BrandCollaborations.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Handshake, DollarSign, Calendar, CheckCircle, Clock, Plus, Edit2, Save, Trash2, TrendingUp, Briefcase } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const BrandCollaborations = () => {
  const { data, addCollaboration, updateCollaboration, deleteCollaboration } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newCollab, setNewCollab] = useState({
    brand: '',
    campaign: '',
    status: 'pending',
    earnings: 0,
    date: new Date().toISOString().split('T')[0],
    deliverables: 1,
    completed: 0
  });

  const handleAddCollab = () => {
    addCollaboration({ ...newCollab, id: Date.now() });
    setShowAddModal(false);
    resetForm();
  };

  const handleEditCollab = (collab) => {
    setEditingId(collab.id);
    setNewCollab(collab);
  };

  const handleSaveEdit = () => {
    updateCollaboration(editingId, newCollab);
    setEditingId(null);
    resetForm();
  };

  const handleDeleteCollab = (id) => {
    deleteCollaboration(id);
  };

  const resetForm = () => {
    setNewCollab({
      brand: '',
      campaign: '',
      status: 'pending',
      earnings: 0,
      date: new Date().toISOString().split('T')[0],
      deliverables: 1,
      completed: 0
    });
  };

  const totalEarnings = data.collaborations.reduce((sum, c) => sum + c.earnings, 0);
  const activeCollabs = data.collaborations.filter(c => c.status === 'active').length;
  const completedCollabs = data.collaborations.filter(c => c.status === 'completed').length;

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-500/20 text-green-400 border-green-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      completed: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    };
    return colors[status] || colors.pending;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500">
              <Handshake className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                Brand Collaborations
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your partnerships and sponsorships</p>
            </div>
          </div>
        </motion.div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl text-white hover:shadow-lg transition"
        >
          <Plus className="w-4 h-4" />
          New Collaboration
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white">
          <DollarSign className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Total Earnings</p>
          <p className="text-3xl font-bold">${totalEarnings.toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          <Briefcase className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Active Campaigns</p>
          <p className="text-3xl font-bold">{activeCollabs}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white">
          <CheckCircle className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Completed</p>
          <p className="text-3xl font-bold">{completedCollabs}</p>
        </div>
        <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl p-6 text-white">
          <TrendingUp className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-sm opacity-90">Avg. Campaign Value</p>
          <p className="text-3xl font-bold">${Math.round(totalEarnings / data.collaborations.length || 0).toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 dark:border-gray-700/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50 border-b border-gray-700">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Brand</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Campaign</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Earnings</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Progress</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Date</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {data.collaborations.map((collab) => (
                  <motion.tr
                    key={collab.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-b border-gray-700/50 hover:bg-gray-800/30 transition"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      {editingId === collab.id ? (
                        <input value={newCollab.brand} onChange={(e) => setNewCollab({ ...newCollab, brand: e.target.value })} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white" />
                      ) : collab.brand}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {editingId === collab.id ? (
                        <input value={newCollab.campaign} onChange={(e) => setNewCollab({ ...newCollab, campaign: e.target.value })} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white" />
                      ) : collab.campaign}
                    </td>
                    <td className="px-6 py-4">
                      {editingId === collab.id ? (
                        <select value={newCollab.status} onChange={(e) => setNewCollab({ ...newCollab, status: e.target.value })} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white">
                          <option value="pending">Pending</option>
                          <option value="active">Active</option>
                          <option value="completed">Completed</option>
                        </select>
                      ) : (
                        <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(collab.status)}`}>
                          {collab.status}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-green-500 font-semibold">
                      {editingId === collab.id ? (
                        <input type="number" value={newCollab.earnings} onChange={(e) => setNewCollab({ ...newCollab, earnings: parseInt(e.target.value) || 0 })} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white w-24" />
                      ) : `$${collab.earnings.toLocaleString()}`}
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-32">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-400">{collab.completed}/{collab.deliverables}</span>
                          <span className="text-gray-400">{Math.round(collab.completed / collab.deliverables * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-1.5">
                          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-1.5 rounded-full" style={{ width: `${collab.completed / collab.deliverables * 100}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">{collab.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {editingId === collab.id ? (
                          <button onClick={handleSaveEdit} className="text-green-500 hover:text-green-400"><Save className="w-4 h-4" /></button>
                        ) : (
                          <button onClick={() => handleEditCollab(collab)} className="text-blue-500 hover:text-blue-400"><Edit2 className="w-4 h-4" /></button>
                        )}
                        <button onClick={() => handleDeleteCollab(collab.id)} className="text-red-500 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-gray-900 rounded-2xl max-w-md w-full p-6 border border-gray-700" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-xl font-bold text-white mb-4">New Brand Collaboration</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Brand Name" value={newCollab.brand} onChange={(e) => setNewCollab({ ...newCollab, brand: e.target.value })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
                <input type="text" placeholder="Campaign Name" value={newCollab.campaign} onChange={(e) => setNewCollab({ ...newCollab, campaign: e.target.value })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
                <select value={newCollab.status} onChange={(e) => setNewCollab({ ...newCollab, status: e.target.value })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none">
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
                <input type="number" placeholder="Earnings ($)" value={newCollab.earnings} onChange={(e) => setNewCollab({ ...newCollab, earnings: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="number" placeholder="Deliverables" value={newCollab.deliverables} onChange={(e) => setNewCollab({ ...newCollab, deliverables: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
                  <input type="date" value={newCollab.date} onChange={(e) => setNewCollab({ ...newCollab, date: e.target.value })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleAddCollab} className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 py-2 rounded-xl text-white font-semibold">Add Collaboration</button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-800 py-2 rounded-xl text-gray-400 font-semibold hover:bg-gray-700">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BrandCollaborations;