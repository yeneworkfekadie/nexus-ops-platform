import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, 
  Plus, Users, Box, Filter, AlertTriangle, CheckCircle2, User, MapPin
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { Booking, Staff, Resource } from '../../types';
import { formatCurrency, formatDate, formatTime, getStatusBadgeColor } from '../../utils/formatters';

interface OperationsCalendarProps {
  onOpenNewBooking: () => void;
}

export const OperationsCalendar: React.FC<OperationsCalendarProps> = ({ onOpenNewBooking }) => {
  const data = StorageService.getIndustryData();
  const bookings = data.bookings;
  const staff = data.staff;
  const resources = data.resources;

  const [currentDate, setCurrentDate] = useState<string>('2026-09-05');
  const [viewMode, setViewMode] = useState<'STAFF_TIMELINE' | 'RESOURCE_MATRIX' | 'DAY_LIST' | 'MONTH'>('STAFF_TIMELINE');
  const [selectedStaffFilter, setSelectedStaffFilter] = useState<string>('ALL');
  const [selectedBookingDetail, setSelectedBookingDetail] = useState<Booking | null>(null);

  // Time grid hours: 08:00 to 19:00
  const hours = [
    '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  const filteredBookings = bookings.filter(b => {
    const matchesDate = b.date === currentDate;
    const matchesStaff = selectedStaffFilter === 'ALL' || b.staffId === selectedStaffFilter;
    return matchesDate && matchesStaff && b.status !== 'CANCELLED';
  });

  const getSlotPosition = (timeStr: string) => {
    const [h, m] = timeStr.split(':').map(Number);
    const startHour = 8;
    const totalMinutesFrom8am = (h - startHour) * 60 + m;
    const totalTimelineMinutes = 11 * 60; // 08:00 to 19:00 = 11 hours
    return Math.max(0, Math.min(100, (totalMinutesFrom8am / totalTimelineMinutes) * 100));
  };

  const getSlotWidth = (durationMinutes: number) => {
    const totalTimelineMinutes = 11 * 60;
    return Math.max(5, (durationMinutes / totalTimelineMinutes) * 100);
  };

  const handlePrevDay = () => {
    const [y, m, d] = currentDate.split('-').map(Number);
    const prev = new Date(y, m - 1, d - 1);
    setCurrentDate(prev.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const [y, m, d] = currentDate.split('-').map(Number);
    const next = new Date(y, m - 1, d + 1);
    setCurrentDate(next.toISOString().split('T')[0]);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header Controls */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        
        {/* Date Selector */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-900 rounded-xl border border-slate-700 p-1">
            <button 
              onClick={handlePrevDay} 
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 text-xs font-bold text-white whitespace-nowrap">
              {formatDate(currentDate)}
            </span>
            <button 
              onClick={handleNextDay} 
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setCurrentDate('2026-09-05')}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-indigo-300 border border-slate-700"
          >
            Today
          </button>
        </div>

        {/* View Switchers & Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          
          {/* Staff Filter */}
          <select
            value={selectedStaffFilter}
            onChange={(e) => setSelectedStaffFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
          >
            <option value="ALL">All Staff Members</option>
            {staff.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          {/* View Mode Buttons */}
          <div className="flex items-center bg-slate-900 rounded-xl border border-slate-700 p-1">
            <button
              onClick={() => setViewMode('STAFF_TIMELINE')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'STAFF_TIMELINE' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Staff Timeline
            </button>
            <button
              onClick={() => setViewMode('RESOURCE_MATRIX')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'RESOURCE_MATRIX' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Resource Matrix
            </button>
            <button
              onClick={() => setViewMode('DAY_LIST')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'DAY_LIST' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Day List
            </button>
          </div>

          {/* Create Booking */}
          <button
            onClick={onOpenNewBooking}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-xs font-bold text-white shadow-md shadow-indigo-500/20 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> New Booking
          </button>

        </div>
      </div>

      {/* VIEW 1: STAFF TIMELINE GANTT */}
      {viewMode === 'STAFF_TIMELINE' && (
        <div className="glass-panel rounded-3xl p-6 space-y-4 overflow-x-auto">
          <div className="min-w-[850px] space-y-4">
            
            {/* Timeline Header with Hours */}
            <div className="grid grid-cols-12 gap-2 text-center text-[11px] font-bold text-slate-400 border-b border-slate-800 pb-2 pl-48">
              {hours.map((h) => (
                <div key={h} className="text-slate-400">{h}</div>
              ))}
            </div>

            {/* Staff Rows */}
            <div className="space-y-4">
              {staff
                .filter(s => selectedStaffFilter === 'ALL' || s.id === selectedStaffFilter)
                .map((st) => {
                  const staffBookings = filteredBookings.filter(b => b.staffId === st.id);
                  return (
                    <div key={st.id} className="flex items-center gap-4">
                      
                      {/* Staff Header Column */}
                      <div className="w-44 shrink-0 flex items-center gap-3">
                        <img src={st.avatar} alt={st.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                        <div className="overflow-hidden">
                          <div className="text-xs font-bold text-white truncate">{st.name}</div>
                          <div className="text-[10px] text-slate-400">{st.role}</div>
                          <div className="text-[9px] text-indigo-400">{staffBookings.length} slots booked</div>
                        </div>
                      </div>

                      {/* Timeline Track */}
                      <div className="flex-1 h-16 bg-slate-900/80 rounded-2xl border border-slate-800 relative overflow-hidden group">
                        
                        {/* Background Grid Lines */}
                        <div className="absolute inset-0 grid grid-cols-12 pointer-events-none divide-x divide-slate-800/40" />

                        {/* Break Period indicator */}
                        {st.schedule.breakStart && st.schedule.breakEnd && (
                          <div
                            className="absolute top-0 bottom-0 bg-slate-800/60 border-x border-slate-700/50 flex items-center justify-center text-[9px] text-slate-500 font-bold uppercase tracking-wider"
                            style={{
                              left: `${getSlotPosition(st.schedule.breakStart)}%`,
                              width: `${getSlotWidth(60)}%`
                            }}
                          >
                            Break
                          </div>
                        )}

                        {/* Booking Event Blocks */}
                        {staffBookings.map((b) => {
                          const leftPos = getSlotPosition(b.startTime);
                          const widthPos = getSlotWidth(b.totalMinutes);
                          return (
                            <div
                              key={b.id}
                              onClick={() => setSelectedBookingDetail(b)}
                              className="absolute top-1.5 bottom-1.5 rounded-xl bg-gradient-to-r from-indigo-600/90 to-purple-600/90 hover:from-indigo-500 hover:to-purple-500 border border-indigo-400/40 p-2 text-left cursor-pointer shadow-lg transition-all hover:scale-[1.02] z-10 overflow-hidden"
                              style={{
                                left: `${leftPos}%`,
                                width: `${widthPos}%`
                              }}
                            >
                              <div className="text-[10px] font-bold text-white truncate leading-tight">
                                {b.serviceName}
                              </div>
                              <div className="text-[9px] text-indigo-200 truncate mt-0.5">
                                {b.customerName} ({formatTime(b.startTime)})
                              </div>
                            </div>
                          );
                        })}

                      </div>
                    </div>
                  );
                })}
            </div>

          </div>
        </div>
      )}

      {/* VIEW 2: RESOURCE MATRIX GANTT */}
      {viewMode === 'RESOURCE_MATRIX' && (
        <div className="glass-panel rounded-3xl p-6 space-y-4 overflow-x-auto">
          <div className="min-w-[850px] space-y-4">
            
            {/* Timeline Header */}
            <div className="grid grid-cols-12 gap-2 text-center text-[11px] font-bold text-slate-400 border-b border-slate-800 pb-2 pl-48">
              {hours.map((h) => (
                <div key={h} className="text-slate-400">{h}</div>
              ))}
            </div>

            {/* Resource Rows */}
            <div className="space-y-4">
              {resources.map((res) => {
                const resBookings = filteredBookings.filter(b => b.resourceId === res.id);
                return (
                  <div key={res.id} className="flex items-center gap-4">
                    
                    {/* Resource Header */}
                    <div className="w-44 shrink-0">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-white truncate">{res.name}</div>
                        <span className="text-[9px] px-1 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                          {res.type}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{res.description}</div>
                    </div>

                    {/* Timeline Track */}
                    <div className="flex-1 h-16 bg-slate-900/80 rounded-2xl border border-slate-800 relative overflow-hidden">
                      <div className="absolute inset-0 grid grid-cols-12 pointer-events-none divide-x divide-slate-800/40" />

                      {resBookings.map((b) => {
                        const leftPos = getSlotPosition(b.startTime);
                        const widthPos = getSlotWidth(b.totalMinutes);
                        return (
                          <div
                            key={b.id}
                            onClick={() => setSelectedBookingDetail(b)}
                            className="absolute top-1.5 bottom-1.5 rounded-xl bg-gradient-to-r from-emerald-600/90 to-teal-600/90 hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/40 p-2 text-left cursor-pointer shadow-lg transition-all hover:scale-[1.02] z-10 overflow-hidden"
                            style={{
                              left: `${leftPos}%`,
                              width: `${widthPos}%`
                            }}
                          >
                            <div className="text-[10px] font-bold text-white truncate leading-tight">
                              {b.serviceName}
                            </div>
                            <div className="text-[9px] text-emerald-200 truncate mt-0.5">
                              {b.customerName} • {b.staffName}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}

      {/* VIEW 3: DAY DETAILED LIST */}
      {viewMode === 'DAY_LIST' && (
        <div className="glass-panel rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Scheduled Bookings for {formatDate(currentDate)} ({filteredBookings.length})
            </span>
          </div>

          <div className="space-y-3">
            {filteredBookings.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No active bookings on this date.
              </div>
            ) : (
              filteredBookings.map((b) => (
                <div 
                  key={b.id}
                  onClick={() => setSelectedBookingDetail(b)}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 cursor-pointer transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 text-center shrink-0">
                      <div className="text-sm font-black text-indigo-400">{formatTime(b.startTime)}</div>
                      <div className="text-[10px] text-slate-400">{b.totalMinutes} min</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{b.customerName}</span>
                        <span className="text-xs font-mono text-slate-400">({b.bookingCode})</span>
                      </div>
                      <div className="text-xs text-slate-300 font-medium">{b.serviceName}</div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        Specialist: <strong className="text-slate-200">{b.staffName}</strong> • {b.resourceName || b.locationName}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getStatusBadgeColor(b.status)}`}>
                      {b.status}
                    </span>
                    <span className="text-sm font-extrabold text-emerald-400">{formatCurrency(b.totalPrice)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* BOOKING DETAIL MODAL */}
      {selectedBookingDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase">Booking Pass Details</span>
                <h3 className="text-base font-bold text-white mt-0.5">{selectedBookingDetail.serviceName}</h3>
              </div>
              <button onClick={() => setSelectedBookingDetail(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-slate-400 text-[10px] block">Customer</span>
                <span className="font-bold text-white">{selectedBookingDetail.customerName}</span>
                <div className="text-[10px] text-slate-400">{selectedBookingDetail.customerEmail}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-slate-400 text-[10px] block">Specialist</span>
                <span className="font-bold text-white">{selectedBookingDetail.staffName}</span>
                <div className="text-[10px] text-indigo-400">Assigned Provider</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-slate-400 text-[10px] block">Date & Time</span>
                <span className="font-bold text-indigo-300">
                  {formatDate(selectedBookingDetail.date)} ({formatTime(selectedBookingDetail.startTime)} - {formatTime(selectedBookingDetail.endTime)})
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-slate-400 text-[10px] block">Facility / Room</span>
                <span className="font-bold text-white">{selectedBookingDetail.resourceName || selectedBookingDetail.locationName}</span>
              </div>
            </div>

            {selectedBookingDetail.notes && (
              <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 text-xs">
                <span className="text-slate-400 text-[10px] block">Customer Notes</span>
                <p className="text-slate-200 mt-0.5">{selectedBookingDetail.notes}</p>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
              <div>
                <span className="text-slate-400 text-[10px]">Total Billing</span>
                <div className="text-sm font-bold text-emerald-400">{formatCurrency(selectedBookingDetail.totalPrice)}</div>
              </div>
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getStatusBadgeColor(selectedBookingDetail.status)}`}>
                {selectedBookingDetail.status}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
