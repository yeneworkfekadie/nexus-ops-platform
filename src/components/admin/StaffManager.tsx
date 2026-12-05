import React, { useState } from 'react';
import { 
  Users, UserCheck, Clock, MapPin, Star, Plus, 
  Check, X, DollarSign, Award, Calendar, Activity
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { Staff } from '../../types';
import { formatCurrency } from '../../utils/formatters';

export const StaffManager: React.FC = () => {
  const [staffList, setStaffList] = useState<Staff[]>(() => StorageService.getStaff());
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New staff form state
  const [newName, setNewName] = useState<string>('');
  const [newRole, setNewRole] = useState<string>('');
  const [newEmail, setNewEmail] = useState<string>('');
  const [newPhone, setNewPhone] = useState<string>('');
  const [newRate, setNewRate] = useState<number>(120);
  const [newSkills, setNewSkills] = useState<string>('General Consultation, Diagnostics');

  const refreshStaff = () => {
    setStaffList([...StorageService.getStaff()]);
  };

  const handleToggleActive = (staff: Staff) => {
    const updated = { ...staff, active: !staff.active };
    StorageService.updateStaff(updated);
    refreshStaff();
  };

  const handleCreateStaff = () => {
    if (!newName || !newRole) return;

    const newStaffMember: Staff = {
      id: `st-${Date.now()}`,
      name: newName,
      role: newRole,
      email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '.')}@nexusops.com`,
      phone: newPhone || '+1 (555) 000-1122',
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 50)}?w=150&auto=format&fit=crop&q=80`,
      skills: newSkills.split(',').map(s => s.trim()),
      hourlyRate: Number(newRate),
      rating: 5.0,
      locations: ['loc-1'],
      schedule: {
        workingDays: [1, 2, 3, 4, 5],
        startTime: '09:00',
        endTime: '17:00',
        breakStart: '12:00',
        breakEnd: '13:00'
      },
      active: true,
      completedTasksCount: 0,
      utilizationPercentage: 80
    };

    StorageService.updateStaff(newStaffMember);
    setShowAddModal(false);
    setNewName('');
    setNewRole('');
    refreshStaff();
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Human Capital & Shifts
            </span>
            <span className="text-xs text-slate-400">Team Rostering & Utilization Engine</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            Staff & Team Operations Manager
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-xs font-bold text-white shadow-md shadow-indigo-500/20 flex items-center gap-1.5 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Team Member
        </button>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staffList.map((st) => (
          <div 
            key={st.id}
            className="glass-card rounded-3xl p-6 border-slate-700/60 hover:border-indigo-500/40 space-y-5 transition-all relative overflow-hidden"
          >
            {/* Top Row: Avatar & Status */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={st.avatar} 
                  alt={st.name} 
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-indigo-500/60 shadow-md shadow-indigo-500/10"
                />
                <div>
                  <h3 className="text-sm font-bold text-white">{st.name}</h3>
                  <div className="text-xs text-indigo-300 font-medium">{st.role}</div>
                  <div className="flex items-center gap-1 text-[11px] text-amber-400 font-bold mt-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{st.rating} Rating</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleToggleActive(st)}
                className={`px-2 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                  st.active 
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' 
                    : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                }`}
              >
                {st.active ? '● Active' : '○ Off-Duty'}
              </button>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-2 text-center p-3 rounded-2xl bg-slate-900 border border-slate-800 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block">Rate/Hr</span>
                <span className="font-bold text-white">{formatCurrency(st.hourlyRate)}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Completed</span>
                <span className="font-bold text-indigo-300">{st.completedTasksCount || 0}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Utilization</span>
                <span className="font-bold text-emerald-400">{st.utilizationPercentage || 85}%</span>
              </div>
            </div>

            {/* Working Schedule */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] uppercase font-bold">Shift Schedule</span>
                <span className="text-white font-mono">{st.schedule.startTime} - {st.schedule.endTime}</span>
              </div>
              
              {/* Working Days Pill Tags */}
              <div className="flex items-center gap-1">
                {dayNames.map((day, idx) => {
                  const isWorking = st.schedule.workingDays.includes(idx);
                  return (
                    <span
                      key={day}
                      className={`flex-1 py-1 rounded text-center text-[10px] font-bold ${
                        isWorking 
                          ? 'bg-indigo-600 text-white shadow-sm' 
                          : 'bg-slate-800 text-slate-600'
                      }`}
                    >
                      {day}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Skills Tags */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Certified Skills</span>
              <div className="flex flex-wrap gap-1.5">
                {st.skills.map((skill, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* ADD STAFF MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Add Team Member</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Full Name & Credentials</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Dr. Jordan Hayes, MD"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Role / Specialization</label>
                <input
                  type="text"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  placeholder="e.g. Senior Neurologist"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Hourly Billing Rate ($)</label>
                  <input
                    type="number"
                    value={newRate}
                    onChange={(e) => setNewRate(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  placeholder="Diagnostics, Surgery, MRI Analysis"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateStaff}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white shadow-md shadow-indigo-500/20"
              >
                Add Specialist
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
