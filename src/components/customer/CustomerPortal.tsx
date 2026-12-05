import React, { useState } from 'react';
import { 
  Calendar, Clock, MapPin, User, CheckCircle2, AlertTriangle, 
  X, RefreshCw, Download, QrCode, FileText, Sparkles, ChevronRight, Plus
} from 'lucide-react';
import { Booking } from '../../types';
import { StorageService } from '../../services/storageService';
import { formatCurrency, formatDate, formatTime, getStatusBadgeColor } from '../../utils/formatters';

interface CustomerPortalProps {
  onOpenBookingWizard: () => void;
}

export const CustomerPortal: React.FC<CustomerPortalProps> = ({ onOpenBookingWizard }) => {
  const [bookings, setBookings] = useState<Booking[]>(() => StorageService.getBookings());
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  
  // Reschedule state
  const [showRescheduleModal, setShowRescheduleModal] = useState<boolean>(false);
  const [rescheduleDate, setRescheduleDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [rescheduleTime, setRescheduleTime] = useState<string>('14:00');
  const [rescheduleError, setRescheduleError] = useState<string>('');

  // Cancel state
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false);
  const [cancelReason, setCancelReason] = useState<string>('');

  // QR Modal
  const [showQrModal, setShowQrModal] = useState<boolean>(false);

  const refreshData = () => {
    setBookings(StorageService.getBookings());
  };

  const upcomingBookings = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS');
  const pastBookings = bookings.filter(b => b.status === 'COMPLETED' || b.status === 'CANCELLED');

  const handleOpenReschedule = (booking: Booking) => {
    setSelectedBooking(booking);
    setRescheduleDate(booking.date);
    setRescheduleTime(booking.startTime);
    setRescheduleError('');
    setShowRescheduleModal(true);
  };

  const handleConfirmReschedule = () => {
    if (!selectedBooking) return;

    // Check conflict
    const [h, m] = rescheduleTime.split(':').map(Number);
    const endMinutes = h * 60 + m + selectedBooking.totalMinutes;
    const endH = Math.floor(endMinutes / 60).toString().padStart(2, '0');
    const endM = (endMinutes % 60).toString().padStart(2, '0');
    const newEndTime = `${endH}:${endM}`;

    const conflict = StorageService.checkBookingConflict(
      rescheduleDate,
      rescheduleTime,
      newEndTime,
      selectedBooking.staffId,
      selectedBooking.resourceId,
      selectedBooking.id
    );

    if (conflict.hasConflict) {
      setRescheduleError(conflict.reason || 'This time slot is unavailable. Please select another time.');
      return;
    }

    StorageService.rescheduleBooking(selectedBooking.id, rescheduleDate, rescheduleTime, newEndTime);
    setShowRescheduleModal(false);
    refreshData();
  };

  const handleConfirmCancel = () => {
    if (!selectedBooking) return;
    StorageService.updateBookingStatus(selectedBooking.id, 'CANCELLED', cancelReason || 'Cancelled by customer');
    setShowCancelModal(false);
    refreshData();
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Customer Header Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-indigo-500/20">
        <div className="flex items-center gap-4">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" 
            alt="David Sterling" 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500 shadow-lg shadow-indigo-500/20"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-white">David Sterling</h1>
              <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                VIP Executive Client
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">d.sterling@acmecorp.com • +1 (555) 912-3041</p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-center flex-1 md:flex-initial">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Spend</span>
            <span className="text-sm font-extrabold text-emerald-400">{formatCurrency(1420)}</span>
          </div>
          <button
            onClick={onOpenBookingWizard}
            className="px-4 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 flex-1 md:flex-initial transition-all"
          >
            <Plus className="w-4 h-4" />
            Book New Service
          </button>
        </div>
      </div>

      {/* Upcoming Active Bookings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            Upcoming & Active Bookings ({upcomingBookings.length})
          </h2>
          <span className="text-xs text-slate-400">Manage time slots, cancel or get QR passes</span>
        </div>

        {upcomingBookings.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center space-y-3">
            <Calendar className="w-12 h-12 text-slate-600 mx-auto" />
            <p className="text-xs text-slate-400">You do not have any active upcoming appointments.</p>
            <button
              onClick={onOpenBookingWizard}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white"
            >
              Schedule an Appointment
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingBookings.map((b) => (
              <div key={b.id} className="glass-card rounded-2xl p-5 border border-slate-700/60 hover:border-indigo-500/40 space-y-4 transition-all">
                
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-mono font-bold text-indigo-400 block">{b.bookingCode}</span>
                    <h3 className="text-sm font-bold text-white mt-0.5">{b.serviceName}</h3>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeColor(b.status)}`}>
                    ● {b.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 py-1">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{formatDate(b.date)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{formatTime(b.startTime)} - {formatTime(b.endTime)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 col-span-2">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <span>Specialist: <strong className="text-slate-200">{b.staffName}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 col-span-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{b.locationName} ({b.resourceName || 'Assigned Suite'})</span>
                  </div>
                </div>

                {b.rescheduledFrom && (
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-300">
                    Rescheduled from: {b.rescheduledFrom}
                  </div>
                )}

                <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      setSelectedBooking(b);
                      setShowQrModal(true);
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center justify-center gap-1 transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5 text-indigo-400" /> Check-in Pass
                  </button>
                  <button
                    onClick={() => handleOpenReschedule(b)}
                    className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center justify-center gap-1 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-indigo-400" /> Reschedule
                  </button>
                  <button
                    onClick={() => {
                      setSelectedBooking(b);
                      setCancelReason('');
                      setShowCancelModal(true);
                    }}
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                    title="Cancel Booking"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Booking History */}
      <div className="space-y-4 pt-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-400" />
          Past Appointment Archive ({pastBookings.length})
        </h2>

        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
                <tr>
                  <th className="p-3.5">Booking Ref</th>
                  <th className="p-3.5">Service & Category</th>
                  <th className="p-3.5">Date & Time</th>
                  <th className="p-3.5">Specialist</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {pastBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-indigo-400">{b.bookingCode}</td>
                    <td className="p-3.5">
                      <div className="font-bold text-white">{b.serviceName}</div>
                      <div className="text-[10px] text-slate-400">{b.serviceCategory}</div>
                    </td>
                    <td className="p-3.5">
                      <div>{formatDate(b.date)}</div>
                      <div className="text-[10px] text-slate-400">{formatTime(b.startTime)}</div>
                    </td>
                    <td className="p-3.5">{b.staffName}</td>
                    <td className="p-3.5 font-bold text-emerald-400">{formatCurrency(b.totalPrice)}</td>
                    <td className="p-3.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeColor(b.status)}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* RESCHEDULE MODAL */}
      {showRescheduleModal && selectedBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Reschedule Appointment</h3>
                <p className="text-xs text-indigo-400">{selectedBooking.bookingCode} • {selectedBooking.serviceName}</p>
              </div>
              <button onClick={() => setShowRescheduleModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {rescheduleError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>{rescheduleError}</span>
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">New Date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">New Time Slot</label>
                <select
                  value={rescheduleTime}
                  onChange={(e) => setRescheduleTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                >
                  {['09:00', '09:30', '10:00', '11:00', '11:30', '13:30', '14:00', '15:00', '16:00', '16:30'].map((t) => (
                    <option key={t} value={t}>{formatTime(t)}</option>
                  ))}
                </select>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-[11px] text-slate-400">
                Specialist: <strong className="text-white">{selectedBooking.staffName}</strong>
                <br />
                Duration: <strong className="text-white">{selectedBooking.totalMinutes} minutes</strong>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReschedule}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white shadow-md shadow-indigo-500/20"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CANCELLATION MODAL */}
      {showCancelModal && selectedBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-rose-500/40 rounded-3xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
                <h3 className="text-base font-bold text-white">Cancel Appointment</h3>
              </div>
              <button onClick={() => setShowCancelModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Are you sure you want to cancel booking <strong className="text-white">{selectedBooking.bookingCode}</strong> for <strong>{selectedBooking.serviceName}</strong>?
            </p>

            <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-400 space-y-1">
              <div className="text-slate-300 font-semibold">Cancellation Policy:</div>
              <div>• Free cancellation up to 24 hours prior to appointment.</div>
              <div>• Full refund of {formatCurrency(selectedBooking.totalPrice)} will be credited back automatically.</div>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Reason for cancellation (optional):</label>
              <input
                type="text"
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="e.g. Schedule conflict, feeling unwell"
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowCancelModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                Keep Booking
              </button>
              <button
                onClick={handleConfirmCancel}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white shadow-md shadow-rose-500/20"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR PASS MODAL */}
      {showQrModal && selectedBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-5 text-center shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-indigo-400 uppercase">Self Check-in Pass</span>
              <button onClick={() => setShowQrModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-white rounded-2xl mx-auto w-fit shadow-xl">
              <QrCode className="w-40 h-40 text-slate-950" />
            </div>

            <div>
              <div className="text-lg font-mono font-black text-white">{selectedBooking.bookingCode}</div>
              <p className="text-xs text-slate-400 mt-0.5">{selectedBooking.serviceName}</p>
              <p className="text-xs font-semibold text-indigo-300 mt-1">
                {formatDate(selectedBooking.date)} at {formatTime(selectedBooking.startTime)}
              </p>
            </div>

            <p className="text-[10px] text-slate-400">
              Present this QR code at the reception kiosk or show to specialist on arrival.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
