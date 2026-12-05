import React, { useState } from 'react';
import { 
  DollarSign, TrendingUp, Calendar, Users, Activity, 
  Clock, AlertCircle, ArrowUpRight, ArrowDownRight, CheckCircle2,
  Sparkles, Layers, ShieldCheck, ChevronRight, Zap
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { formatCurrency, formatDate, formatTime, getStatusBadgeColor } from '../../utils/formatters';

interface DashboardOverviewProps {
  onNavigateTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigateTab }) => {
  const data = StorageService.getIndustryData();
  const bookings = data.bookings;
  const staff = data.staff;
  const resources = data.resources;
  const invoices = data.invoices;
  const tasks = data.workflowTasks;

  // Calculate Metrics
  const totalRevenue = invoices
    .filter(i => i.status === 'PAID')
    .reduce((sum, i) => sum + i.totalAmount, 0);

  const pendingRevenue = invoices
    .filter(i => i.status === 'SENT' || i.status === 'OVERDUE')
    .reduce((sum, i) => sum + i.totalAmount, 0);

  const activeBookingsCount = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS').length;
  const completedCount = bookings.filter(b => b.status === 'COMPLETED').length;
  
  // Calculate average utilization
  const avgUtilization = Math.round(
    staff.reduce((sum, s) => sum + (s.utilizationPercentage || 85), 0) / (staff.length || 1)
  );

  const todayStr = new Date().toISOString().split('T')[0];
  const todayBookings = bookings.filter(b => b.date === todayStr || b.date === '2026-09-05');

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Top Welcome Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Live Operations Control
            </span>
            <span className="text-xs text-slate-400">● Real-time Telemetry Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1.5">
            Executive Command Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Operational pulse for <strong className="text-slate-200">{data.name}</strong> • {data.tagline}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigateTab('workflow')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Active Tasks ({tasks.filter(t => t.stage !== 'COMPLETED').length})
          </button>
          <button
            onClick={() => onNavigateTab('booking-engine')}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition-all"
          >
            + Create Booking
          </button>
        </div>
      </div>

      {/* KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Revenue */}
        <div className="glass-card rounded-2xl p-5 border-slate-700/60 hover:border-emerald-500/40">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Collected Revenue</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-white">{formatCurrency(totalRevenue)}</span>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+24.8% vs last month</span>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
            <span>Pending Invoicing</span>
            <span className="text-amber-400 font-bold">{formatCurrency(pendingRevenue)}</span>
          </div>
        </div>

        {/* Metric 2: Bookings Volume */}
        <div className="glass-card rounded-2xl p-5 border-slate-700/60 hover:border-indigo-500/40">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active Bookings</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-white">{activeBookingsCount} Active</span>
            <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-semibold mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>{completedCount} completed this week</span>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
            <span>Conversion Rate</span>
            <span className="text-white font-bold">94.2%</span>
          </div>
        </div>

        {/* Metric 3: Staff Utilization */}
        <div className="glass-card rounded-2xl p-5 border-slate-700/60 hover:border-purple-500/40">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Staff Utilization</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-white">{avgUtilization}%</span>
            <div className="flex items-center gap-1.5 text-xs text-purple-400 font-semibold mt-1">
              <span>{staff.filter(s => s.active).length} specialists active today</span>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
            <span>Optimal Capacity Band</span>
            <span className="text-emerald-400 font-bold">Optimal (80-90%)</span>
          </div>
        </div>

        {/* Metric 4: Resource Occupancy */}
        <div className="glass-card rounded-2xl p-5 border-slate-700/60 hover:border-amber-500/40">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Facility Occupancy</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-white">78.5%</span>
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold mt-1">
              <span>{resources.filter(r => r.status === 'OCCUPIED').length} / {resources.length} bays occupied</span>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
            <span>Clean & Sanitized</span>
            <span className="text-emerald-400 font-bold">100% Ready</span>
          </div>
        </div>

      </div>

      {/* Middle Section: Today's Operations Feed & Capacity Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Today's Schedule Timeline & Dispatches */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-bold text-white">Today's Appointment & Dispatch Stream</h2>
            </div>
            <button
              onClick={() => onNavigateTab('calendar')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
            >
              View Full Calendar <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {todayBookings.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No bookings scheduled for today. Click "Create Booking" to add one.
              </div>
            ) : (
              todayBookings.map((b) => (
                <div key={b.id} className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-16 text-center shrink-0">
                      <div className="text-xs font-black text-white">{formatTime(b.startTime)}</div>
                      <div className="text-[10px] text-slate-400">{b.totalMinutes}m</div>
                    </div>
                    <div className="border-l border-slate-700 pl-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{b.customerName}</span>
                        <span className="text-[10px] font-mono text-slate-400">({b.bookingCode})</span>
                      </div>
                      <div className="text-xs text-indigo-300 font-medium">{b.serviceName}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Specialist: <strong className="text-slate-200">{b.staffName}</strong> • {b.resourceName || b.locationName}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeColor(b.status)}`}>
                      {b.status}
                    </span>
                    <span className="text-xs font-bold text-emerald-400">{formatCurrency(b.totalPrice)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Col: Urgent Operational Alerts & Staff Leaderboard */}
        <div className="space-y-6">
          
          {/* Urgent Ops Alerts */}
          <div className="glass-panel rounded-2xl p-5 space-y-3 border-amber-500/20">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase">
                <AlertCircle className="w-4 h-4" />
                Operational Attention
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                2 Items
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="text-slate-200 font-semibold">VIP Arrival in 30 Min</div>
                <div className="text-[11px] text-slate-400 mt-0.5">David Sterling (Executive) arrives at 10:00 AM for Cardiology. Suite 101 prepared.</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
                <div className="text-slate-200 font-semibold">Pending Invoice Collection</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Invoice INV-2026-0893 ($172.80) pending receipt on site.</div>
              </div>
            </div>
          </div>

          {/* Staff Leaderboard & Workload */}
          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-white flex items-center gap-1.5 uppercase">
                <Users className="w-4 h-4 text-indigo-400" />
                Staff Performance
              </span>
              <span className="text-[10px] text-slate-400">Weekly Utilization</span>
            </div>

            <div className="space-y-2.5">
              {staff.slice(0, 3).map((st) => (
                <div key={st.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <img src={st.avatar} alt={st.name} className="w-5 h-5 rounded-full object-cover" />
                      <span className="font-semibold text-slate-200 truncate max-w-[140px]">{st.name}</span>
                    </div>
                    <span className="font-bold text-indigo-300">{st.utilizationPercentage || 85}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" 
                      style={{ width: `${st.utilizationPercentage || 85}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
