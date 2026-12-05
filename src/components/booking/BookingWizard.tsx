import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, Clock, CheckCircle, ArrowRight, ArrowLeft, 
  User, Sparkles, CreditCard, Shield, Download, QrCode, MapPin, 
  AlertCircle, Check, DollarSign, RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Service, Staff, Resource, Location, ServiceAddon, TimeSlot, Booking } from '../../types';
import { StorageService } from '../../services/storageService';
import { formatCurrency, formatDate, formatTime } from '../../utils/formatters';

interface BookingWizardProps {
  onBookingComplete?: (booking: Booking) => void;
  onCancel?: () => void;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({
  onBookingComplete,
  onCancel
}) => {
  const data = StorageService.getIndustryData();
  const services = data.services;
  const staffList = data.staff;
  const resources = data.resources;
  const locations = data.locations;

  // Wizard State
  const [step, setStep] = useState<number>(1);
  const [selectedLocation, setSelectedLocation] = useState<Location>(locations[0]);
  const [selectedService, setSelectedService] = useState<Service>(services[0]);
  const [selectedStaff, setSelectedStaff] = useState<Staff | 'ANY'>('ANY');
  const [selectedResource, setSelectedResource] = useState<Resource | undefined>(resources[0]);
  
  // Date & Time
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);

  // Add-ons
  const [selectedAddons, setSelectedAddons] = useState<ServiceAddon[]>([]);

  // Customer Details
  const [customerName, setCustomerName] = useState<string>('David Sterling');
  const [customerEmail, setCustomerEmail] = useState<string>('d.sterling@acmecorp.com');
  const [customerPhone, setCustomerPhone] = useState<string>('+1 (555) 912-3041');
  const [customerNotes, setCustomerNotes] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'CREDIT_CARD' | 'STRIPE' | 'CASH_ON_SITE'>('CREDIT_CARD');

  // Completed Booking
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Re-generate available slots whenever date, service, or staff changes
  useEffect(() => {
    if (!selectedService || !selectedDate) return;

    const assignedStaff = selectedStaff === 'ANY' ? staffList[0] : selectedStaff;
    if (!assignedStaff) return;

    const slots = StorageService.generateAvailableTimeSlots(
      selectedService,
      assignedStaff,
      selectedDate,
      selectedResource?.id
    );
    setAvailableSlots(slots);
    if (slots.length > 0 && slots.some(s => s.available)) {
      const firstAvail = slots.find(s => s.available);
      if (firstAvail) setSelectedTime(firstAvail.time);
    } else {
      setSelectedTime('');
    }
  }, [selectedService, selectedStaff, selectedResource, selectedDate]);

  // Pricing calculations
  const basePrice = selectedService.price;
  const addonsTotal = selectedAddons.reduce((acc, a) => acc + a.price, 0);
  const subtotal = basePrice + addonsTotal;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const totalPrice = Number((subtotal + tax).toFixed(2));

  const handleAddonToggle = (addon: ServiceAddon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleConfirmBooking = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      const assignedStaff = selectedStaff === 'ANY' ? staffList[0] : selectedStaff;
      
      // Compute end time
      const [h, m] = selectedTime.split(':').map(Number);
      const startMin = h * 60 + m;
      const endMin = startMin + selectedService.durationMinutes;
      const endH = Math.floor(endMin / 60).toString().padStart(2, '0');
      const endM = (endMin % 60).toString().padStart(2, '0');
      const endTime = `${endH}:${endM}`;

      const created = StorageService.createBooking({
        customerId: `cust-${Date.now()}`,
        customerName,
        customerEmail,
        customerPhone,
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        serviceCategory: selectedService.category,
        staffId: assignedStaff.id,
        staffName: assignedStaff.name,
        resourceId: selectedResource?.id,
        resourceName: selectedResource?.name,
        locationId: selectedLocation.id,
        locationName: selectedLocation.name,
        date: selectedDate,
        startTime: selectedTime,
        endTime,
        totalMinutes: selectedService.durationMinutes,
        totalPrice: subtotal,
        status: 'CONFIRMED',
        paymentStatus: paymentMethod === 'CASH_ON_SITE' ? 'PENDING' : 'PAID',
        paymentMethod,
        notes: customerNotes,
        addons: selectedAddons,
      });

      setCompletedBooking(created);
      setIsSubmitting(false);
      setStep(5); // Success step

      // Confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Safe fallback
      }

      if (onBookingComplete) {
        onBookingComplete(created);
      }
    }, 800);
  };

  // Generate .ICS Calendar File download
  const handleDownloadCalendar = () => {
    if (!completedBooking) return;
    const cleanDate = completedBooking.date.replace(/-/g, '');
    const cleanStartTime = completedBooking.startTime.replace(':', '') + '00';
    const cleanEndTime = completedBooking.endTime.replace(':', '') + '00';

    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//NexusOps//Booking Platform//EN',
      'BEGIN:VEVENT',
      `UID:${completedBooking.bookingCode}@nexusops.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART:${cleanDate}T${cleanStartTime}`,
      `DTEND:${cleanDate}T${cleanEndTime}`,
      `SUMMARY:${completedBooking.serviceName} with ${completedBooking.staffName}`,
      `DESCRIPTION:Booking Code: ${completedBooking.bookingCode}\\nLocation: ${completedBooking.locationName}`,
      `LOCATION:${completedBooking.locationName}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Booking-${completedBooking.bookingCode}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Step Indicator */}
      {step < 5 && (
        <div className="glass-panel rounded-2xl p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-indigo-400">Step {step} of 4</span>
              <h2 className="text-xl font-extrabold text-white mt-0.5">
                {step === 1 && 'Select Service & Facility Location'}
                {step === 2 && 'Choose Specialist & Allocated Room/Resource'}
                {step === 3 && 'Select Date, Time & Add-ons'}
                {step === 4 && 'Customer Details & Instant Checkout'}
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div 
                  key={s} 
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step === s 
                      ? 'bg-indigo-600 text-white ring-4 ring-indigo-500/20 shadow-lg' 
                      : step > s 
                        ? 'bg-emerald-500 text-slate-950' 
                        : 'bg-slate-800 text-slate-500 border border-slate-700'
                  }`}
                >
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Form Body with Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left/Middle: Step Form Content */}
        <div className={`space-y-6 ${step === 5 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
          
          {/* STEP 1: SERVICE & LOCATION */}
          {step === 1 && (
            <div className="space-y-6">
              
              {/* Location Picker */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  Select Business Location / Branch
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {locations.map((loc) => (
                    <div
                      key={loc.id}
                      onClick={() => setSelectedLocation(loc)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        selectedLocation.id === loc.id
                          ? 'bg-indigo-600/20 border-indigo-500 shadow-md shadow-indigo-500/10'
                          : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{loc.name}</span>
                        {selectedLocation.id === loc.id && <CheckCircle className="w-4 h-4 text-indigo-400" />}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">{loc.address}, {loc.city}</p>
                      <div className="text-[10px] text-slate-500 mt-2">{loc.openHours}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Selection Cards */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  Available Services & Packages
                </label>
                <div className="space-y-3">
                  {services.map((srv) => (
                    <div
                      key={srv.id}
                      onClick={() => setSelectedService(srv)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedService.id === srv.id
                          ? 'bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-500/15'
                          : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-white">{srv.name}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 font-medium">
                              {srv.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{srv.description}</p>
                          <div className="flex items-center gap-4 text-xs text-slate-300 mt-3">
                            <span className="flex items-center gap-1 text-slate-400">
                              <Clock className="w-3.5 h-3.5 text-indigo-400" />
                              {srv.durationMinutes} Minutes
                            </span>
                            <span className="text-slate-500">•</span>
                            <span className="text-xs text-emerald-400 font-semibold">
                              Buffer: {srv.bufferBeforeMinutes + srv.bufferAfterMinutes}m pre/post
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-black text-white">{formatCurrency(srv.price)}</span>
                          <div className="text-[10px] text-slate-400">Base fee</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* STEP 2: STAFF & RESOURCE */}
          {step === 2 && (
            <div className="space-y-6">
              {/* Specialist Selection */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-4 h-4 text-indigo-400" />
                  Select Specialist / Provider
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setSelectedStaff('ANY')}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                      selectedStaff === 'ANY'
                        ? 'bg-indigo-600/20 border-indigo-500'
                        : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs text-indigo-300">
                      AUTO
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">First Available Specialist</div>
                      <div className="text-[10px] text-slate-400">Fastest booking allocation</div>
                    </div>
                  </div>

                  {staffList.map((st) => (
                    <div
                      key={st.id}
                      onClick={() => setSelectedStaff(st)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${
                        selectedStaff !== 'ANY' && selectedStaff.id === st.id
                          ? 'bg-indigo-600/20 border-indigo-500'
                          : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                      }`}
                    >
                      <img src={st.avatar} alt={st.name} className="w-10 h-10 rounded-full object-cover border border-slate-600" />
                      <div className="overflow-hidden">
                        <div className="text-xs font-bold text-white truncate">{st.name}</div>
                        <div className="text-[10px] text-slate-400">{st.role} • ★ {st.rating}</div>
                        <div className="text-[10px] text-indigo-400 truncate">{st.skills.join(', ')}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resource / Facility Selection */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-indigo-400" />
                  Assigned Facility, Room or Resource
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {resources.map((res) => (
                    <div
                      key={res.id}
                      onClick={() => setSelectedResource(res)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        selectedResource?.id === res.id
                          ? 'bg-indigo-600/20 border-indigo-500'
                          : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{res.name}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                          {res.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">{res.description}</p>
                      <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                        {res.features?.map((f, i) => (
                          <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* STEP 3: DATE, TIME & ADDONS */}
          {step === 3 && (
            <div className="space-y-6">
              
              {/* Date & Time Slot Picker */}
              <div className="glass-card rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <CalendarIcon className="w-4 h-4 text-indigo-400" />
                    Select Appointment Date
                  </label>
                  <input
                    type="date"
                    min={todayStr}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="pt-2">
                  <span className="text-xs font-semibold text-slate-300 mb-2 block">
                    Available Live Slots for {formatDate(selectedDate)}:
                  </span>
                  
                  {availableSlots.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 text-center text-xs text-slate-400">
                      No availability on this date (Specialist not scheduled or holiday).
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-52 overflow-y-auto pr-1">
                      {availableSlots.map((slot, idx) => (
                        <button
                          key={idx}
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`p-2 rounded-lg text-xs font-semibold border transition-all ${
                            selectedTime === slot.time
                              ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-500/30 ring-2 ring-indigo-400/40'
                              : slot.available
                                ? 'bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700 hover:border-slate-600'
                                : 'bg-slate-900/40 text-slate-600 border-slate-800 cursor-not-allowed line-through'
                          }`}
                          title={slot.conflictReason || 'Available'}
                        >
                          {formatTime(slot.time)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Add-ons & Extra Services */}
              {selectedService.addons && selectedService.addons.length > 0 && (
                <div className="glass-card rounded-2xl p-5 space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    Recommended Add-ons & Upgrades
                  </label>
                  <div className="space-y-2">
                    {selectedService.addons.map((addon) => {
                      const isChecked = selectedAddons.some(a => a.id === addon.id);
                      return (
                        <div
                          key={addon.id}
                          onClick={() => handleAddonToggle(addon)}
                          className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                            isChecked
                              ? 'bg-indigo-600/20 border-indigo-500'
                              : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                              isChecked ? 'bg-indigo-600 border-indigo-400 text-white' : 'border-slate-600 bg-slate-800'
                            }`}>
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <div>
                              <span className="text-xs font-bold text-white">{addon.name}</span>
                              {addon.durationMinutes && (
                                <span className="text-[10px] text-slate-400 ml-2">+{addon.durationMinutes} min</span>
                              )}
                            </div>
                          </div>
                          <span className="text-xs font-bold text-emerald-400">+{formatCurrency(addon.price)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* STEP 4: CUSTOMER DETAILS & CHECKOUT */}
          {step === 4 && (
            <div className="space-y-6">
              
              {/* Contact Information */}
              <div className="glass-card rounded-2xl p-5 space-y-4">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-4 h-4 text-indigo-400" />
                  Customer Registration & Contact Details
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Full Legal Name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      placeholder="e.g. David Sterling"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Email Address (For Confirmation)</label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      placeholder="e.g. david@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Mobile Phone (For SMS Reminders)</label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Special Requests / Clinical Notes</label>
                    <input
                      type="text"
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      placeholder="e.g. Sensitive to cold, requires parking pass"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Simulator */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-indigo-400" />
                  Select Payment Gateway & Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'CREDIT_CARD', label: 'Credit / Debit Card', sub: 'Instant Stripe Sandbox' },
                    { id: 'STRIPE', label: 'Stripe 1-Click Pay', sub: 'Apple Pay / Google Pay' },
                    { id: 'CASH_ON_SITE', label: 'Pay at Reception', sub: 'Cash / Card on Arrival' }
                  ].map((m) => (
                    <div
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === m.id
                          ? 'bg-indigo-600/20 border-indigo-500'
                          : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                      }`}
                    >
                      <div className="text-xs font-bold text-white">{m.label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{m.sub}</div>
                    </div>
                  ))}
                </div>

                {paymentMethod !== 'CASH_ON_SITE' && (
                  <div className="mt-3 p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 space-y-2">
                    <div className="text-[11px] text-slate-400 flex items-center justify-between">
                      <span>Card Number (Simulated)</span>
                      <span className="text-indigo-400">🔒 256-bit SSL Encrypted</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input 
                        type="text" 
                        readOnly 
                        value="•••• •••• •••• 4242" 
                        className="col-span-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white" 
                      />
                      <input 
                        type="text" 
                        readOnly 
                        value="12/28  CVC 912" 
                        className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white" 
                      />
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* STEP 5: SUCCESS CONFIRMATION & PASS */}
          {step === 5 && completedBooking && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 text-center border-indigo-500/40 glow-indigo">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 mx-auto flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-500/20">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-emerald-400">Booking Confirmed & Dispatched</span>
                <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                  You're all set, {completedBooking.customerName}!
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Confirmation SMS and calendar invite have been dispatched.
                </p>
              </div>

              {/* Boarding-Pass Style Card */}
              <div className="max-w-xl mx-auto rounded-2xl bg-slate-900 border border-slate-700 p-6 text-left shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-indigo-400">Booking Pass Reference</span>
                    <div className="text-xl font-mono font-black text-white">{completedBooking.bookingCode}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Status</span>
                    <div className="text-xs font-bold text-emerald-400">● {completedBooking.status}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Service</span>
                    <span className="font-bold text-white">{completedBooking.serviceName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Assigned Specialist</span>
                    <span className="font-bold text-white">{completedBooking.staffName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Date & Time</span>
                    <span className="font-bold text-indigo-300">
                      {formatDate(completedBooking.date)} at {formatTime(completedBooking.startTime)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Room / Resource</span>
                    <span className="font-bold text-white">{completedBooking.resourceName || 'Designated Bay'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Facility Location</span>
                    <span className="font-bold text-white">{completedBooking.locationName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Total Amount Paid</span>
                    <span className="font-bold text-emerald-400">{formatCurrency(completedBooking.totalPrice)}</span>
                  </div>
                </div>

                {/* QR Code Verification badge */}
                <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white text-slate-950">
                      <QrCode className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">Digital Check-in QR</span>
                      <span className="text-[10px] text-slate-400">Scan at kiosk or show to specialist</span>
                    </div>
                  </div>
                  <button
                    onClick={handleDownloadCalendar}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors"
                  >
                    <Download className="w-4 h-4 text-indigo-400" />
                    Save .ICS
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setStep(1);
                    setCompletedBooking(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
                >
                  Book Another Service
                </button>
                <button
                  onClick={() => {
                    if (onCancel) onCancel();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition-all"
                >
                  Go to Master Schedule
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Right Sidebar: Real-time Order Summary */}
        {step < 5 && (
          <div className="glass-card rounded-2xl p-5 space-y-4 h-fit sticky top-24">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Booking Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 text-[10px]">Selected Service:</span>
                <div className="font-bold text-white">{selectedService.name}</div>
                <div className="text-[10px] text-indigo-400">{selectedService.durationMinutes} min appointment</div>
              </div>

              <div>
                <span className="text-slate-400 text-[10px]">Specialist:</span>
                <div className="font-bold text-white">
                  {selectedStaff === 'ANY' ? 'First Available Specialist' : selectedStaff.name}
                </div>
              </div>

              <div>
                <span className="text-slate-400 text-[10px]">Date & Time Slot:</span>
                <div className="font-bold text-white">
                  {formatDate(selectedDate)}
                  {selectedTime && ` at ${formatTime(selectedTime)}`}
                </div>
              </div>

              <div>
                <span className="text-slate-400 text-[10px]">Facility:</span>
                <div className="font-bold text-white">{selectedLocation.name}</div>
              </div>

              {selectedAddons.length > 0 && (
                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-400 text-[10px] block mb-1">Included Add-ons:</span>
                  {selectedAddons.map((addon) => (
                    <div key={addon.id} className="flex items-center justify-between text-[11px] text-slate-300">
                      <span>+ {addon.name}</span>
                      <span className="text-emerald-400">{formatCurrency(addon.price)}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Price Calculation breakdown */}
              <div className="pt-3 border-t border-slate-800 space-y-1.5">
                <div className="flex justify-between text-slate-400 text-xs">
                  <span>Base Service Fee</span>
                  <span>{formatCurrency(basePrice)}</span>
                </div>
                {addonsTotal > 0 && (
                  <div className="flex justify-between text-slate-400 text-xs">
                    <span>Add-ons Total</span>
                    <span>{formatCurrency(addonsTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400 text-xs">
                  <span>Estimated Tax (8%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-slate-800">
                  <span>Total Amount</span>
                  <span className="text-emerald-400">{formatCurrency(totalPrice)}</span>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="pt-4 flex items-center gap-2">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors flex items-center justify-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              )}
              {step < 4 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={step === 3 && !selectedTime}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center gap-1 ${
                    step === 3 && !selectedTime
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/25'
                  }`}
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleConfirmBooking}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Processing...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" /> Confirm & Pay
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
