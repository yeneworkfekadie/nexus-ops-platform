import React, { useState } from 'react';
import { 
  Users, Search, Star, Calendar, DollarSign, 
  MapPin, Mail, Phone, Tag, Plus, ChevronRight, FileText
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { Customer, Booking } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';

interface CustomerCRMProps {
  onBookForCustomer?: (customer: Customer) => void;
}

export const CustomerCRM: React.FC<CustomerCRMProps> = ({ onBookForCustomer }) => {
  const data = StorageService.getIndustryData();
  const customers = data.customers;
  const bookings = data.bookings;

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(customers[0] || null);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const customerBookings = selectedCustomer 
    ? bookings.filter(b => b.customerId === selectedCustomer.id || b.customerEmail === selectedCustomer.email)
    : [];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Customer Intelligence CRM
            </span>
            <span className="text-xs text-slate-400">Client Profiles, LTV & Booking History</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            Customer Relationship & Accounts
          </h1>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email or tag..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Main CRM Layout: Left Master List, Right Customer Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Customer Directory */}
        <div className="glass-panel rounded-3xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 px-2 pb-2 border-b border-slate-800">
            <span>Client Directory ({filteredCustomers.length})</span>
            <span>Sorted by LTV</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredCustomers.map((cust) => (
              <div
                key={cust.id}
                onClick={() => setSelectedCustomer(cust)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  selectedCustomer?.id === cust.id
                    ? 'bg-indigo-600/20 border-indigo-500 shadow-md shadow-indigo-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img src={cust.avatar} alt={cust.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white">{cust.name}</span>
                      {cust.vip && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate max-w-[150px]">{cust.email}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-emerald-400">{formatCurrency(cust.totalSpend)}</div>
                  <div className="text-[10px] text-slate-400">{cust.totalBookings} Bookings</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 2 Cols: Customer Detailed Dossier */}
        <div className="lg:col-span-2 space-y-6">
          {selectedCustomer ? (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border-slate-700/60">
              
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedCustomer.avatar} 
                    alt={selectedCustomer.name} 
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-white">{selectedCustomer.name}</h2>
                      {selectedCustomer.vip && (
                        <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          VIP Client
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{selectedCustomer.company || 'Private Client'}</div>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                      <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {selectedCustomer.email}</span>
                      <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {selectedCustomer.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right flex sm:block items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Lifetime Revenue</span>
                  <span className="text-xl font-black text-emerald-400">{formatCurrency(selectedCustomer.totalSpend)}</span>
                </div>
              </div>

              {/* Tags & Internal Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-indigo-400" /> Account Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedCustomer.tags.map((t, idx) => (
                      <span key={idx} className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Internal Staff Notes</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedCustomer.notes}</p>
                </div>
              </div>

              {/* Booking History Timeline */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-400" />
                    Appointment History ({customerBookings.length})
                  </h3>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {customerBookings.map((b) => (
                    <div key={b.id} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-indigo-400">{b.bookingCode}</span>
                          <span className="font-bold text-white">{b.serviceName}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {formatDate(b.date)} • Specialist: {b.staffName}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-bold text-emerald-400">{formatCurrency(b.totalPrice)}</div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{b.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-12 text-center text-xs text-slate-400">
              Select a customer from the directory to view complete details.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
