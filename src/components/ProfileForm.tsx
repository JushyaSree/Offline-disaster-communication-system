import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Phone, Droplets, Heart, ShieldCheck, Save } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileFormProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({ profile, onSave }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-6 p-8 bg-white rounded-3xl border border-slate-200 shadow-xl">
      <div className="flex items-center space-x-4 mb-2">
        <div className="p-3 bg-blue-100 rounded-2xl">
          <ShieldCheck className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Emergency Profile</h2>
          <p className="text-xs text-slate-500 font-medium tracking-widest uppercase">Used for rescue identification</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-900 font-bold"
          />
        </div>

        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-900 font-bold"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative">
            <Droplets className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-400" />
            <select
              value={formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-900 font-bold appearance-none"
            >
              <option value="">Blood Group</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
          <div className="relative">
            <Heart className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-400" />
            <input
              type="text"
              placeholder="Emergency Contact"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-slate-900 font-bold"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
        <input
          type="checkbox"
          id="anonymous"
          checked={formData.isAnonymous}
          onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
          className="w-5 h-5 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
        />
        <label htmlFor="anonymous" className="text-xs font-bold text-blue-700 uppercase tracking-widest">
          Use Anonymous ID in Mesh Network
        </label>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-3 shadow-xl hover:bg-slate-800 transition-colors"
      >
        <Save className="w-5 h-5" />
        <span>Save Emergency Profile</span>
      </motion.button>
    </form>
  );
};
