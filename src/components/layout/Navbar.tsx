import React, { useState } from 'react';
import { 
  Building2, Stethoscope, Wrench, Sparkles, 
  Bell, User, ShieldCheck, RefreshCw, Plus, 
  Calendar, Layers, Users, Box, FileText, Zap, Code2, HeartHandshake, CheckCircle2
} from 'lucide-react';
import { IndustryType, UserRole, ActivityLog } from '../../types';
import { StorageService } from '../../services/storageService';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  activeIndustry: IndustryType;
  setActiveIndustry: (ind: IndustryType) => void;
  activityLogs: ActivityLog[];
  onOpenNewBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  activeRole,
  setActiveRole,
  activeIndustry,
  setActiveIndustry,
  activityLogs,
  onOpenNewBooking
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showIndustryDropdown, setShowIndustryDropdown] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const industryIcons: Record<IndustryType, React.ReactNode> = {
    HEALTHCARE: <Stethoscope className="w-4 h-4 text-emerald-400" />,
    COWORKING: <Building2 className="w-4 h-4 text-indigo-400" />,
    FIELD_SERVICE: <Wrench className="w-4 h-4 text-amber-400" />,
    SALON_SPA: <Sparkles className="w-4 h-4 text-pink-400" />
  };

  const industryLabels: Record<IndustryType, { title: string; subtitle: string }> = {
    HEALTHCARE: { title: 'Apex Medical & Wellness', subtitle: 'Clinical & Diagnostics' },
    COWORKING: { title: 'Nexus Enterprise Workspaces', subtitle: 'Boardrooms & Labs' },
    FIELD_SERVICE: { title: 'Titan Pro Field Dispatch', subtitle: 'HVAC & Mobile Techs' },
    SALON_SPA: { title: 'Aura Luxury Sanctuary', subtitle: 'MedSpa & Suites' }
  };

  const roleLabels: Record<UserRole, { label: string; badge: string; color: string }> = {
    SUPER_ADMIN: { label: 'Super Admin', badge: 'Full Access', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' },
    OPS_MANAGER: { label: 'Operations Manager', badge: 'Dispatch & Ops', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
    STAFF: { label: 'Service Provider / Staff', badge: 'Assigned Only', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
    CUSTOMER: { label: 'Customer / Client', badge: 'Self-Service', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' }
  };

  const handleResetData = () => {
    StorageService.resetToDefaults(activeIndustry);
    setResetSuccess(true);
    setTimeout(() => setResetSuccess(false), 2000);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Industry Selector */}
          <div className="flex items-center gap-4">
            <div 
              onClick={() => setCurrentTab('dashboard')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-white">Nexus<span className="text-indigo-400">Ops</span></span>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Enterprise OS
                  </span>
                </div>
                <p className="text-xs text-slate-400">Booking & Operations Suite</p>
              </div>
            </div>

            {/* Industry Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowIndustryDropdown(!showIndustryDropdown);
                  setShowRoleDropdown(false);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs font-medium text-slate-200 transition-colors shadow-sm"
              >
                {industryIcons[activeIndustry]}
                <span className="hidden md:inline font-semibold">{industryLabels[activeIndustry].title}</span>
                <span className="text-slate-400 text-[10px]">▼</span>
              </button>

              {showIndustryDropdown && (
                <div className="absolute left-0 mt-2 w-72 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                    Select Industry Model Preset
                  </div>
                  {(Object.keys(industryLabels) as IndustryType[]).map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setActiveIndustry(type);
                        StorageService.setActiveIndustry(type);
                        setShowIndustryDropdown(false);
                      }}
                      className={`w-full flex items-start gap-3 p-2.5 rounded-lg text-left transition-colors ${
                        activeIndustry === type 
                          ? 'bg-indigo-600/20 border border-indigo-500/40 text-white' 
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="mt-0.5 p-1.5 rounded bg-slate-800 border border-slate-700">
                        {industryIcons[type]}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-100">{industryLabels[type].title}</div>
                        <div className="text-[11px] text-slate-400">{industryLabels[type].subtitle}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Action Toolbar */}
          <div className="flex items-center gap-2.5">
            
            {/* Quick Booking Button */}
            <button
              onClick={onOpenNewBooking}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-xs shadow-md shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Booking</span>
            </button>

            {/* Reset Demo Data Button */}
            <button
              onClick={handleResetData}
              title="Reset sample data for active industry"
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              {resetSuccess ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowIndustryDropdown(false);
                  setShowRoleDropdown(false);
                }}
                className="relative p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {activityLogs.length > 5 ? '5+' : activityLogs.length}
                </span>
              </button>

              {/* Notification Drawer */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-3 z-50 animate-in fade-in duration-100">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-slate-200">Live Activity & Notifications</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                      Real-time Feed
                    </span>
                  </div>
                  <div className="mt-2 max-h-72 overflow-y-auto space-y-2">
                    {activityLogs.slice(0, 6).map((log) => (
                      <div key={log.id} className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/50 text-xs">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                          <span className="font-semibold text-indigo-300">{log.type}</span>
                          <span>{log.timestamp}</span>
                        </div>
                        <p className="text-slate-200 font-normal leading-relaxed">{log.message}</p>
                        <div className="mt-1 text-[10px] text-slate-400">Actor: {log.actorName} ({log.actorRole})</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Role Switcher */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowRoleDropdown(!showRoleDropdown);
                  setShowIndustryDropdown(false);
                  setShowNotifications(false);
                }}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${roleLabels[activeRole].color}`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span className="hidden md:inline">{roleLabels[activeRole].label}</span>
                <span className="text-[10px] opacity-75">▼</span>
              </button>

              {showRoleDropdown && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                    Simulate User Role (RBAC)
                  </div>
                  {(Object.keys(roleLabels) as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setActiveRole(r);
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left transition-colors ${
                        activeRole === r 
                          ? 'bg-indigo-600/20 border border-indigo-500/40 text-white' 
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-slate-400" />
                        <span className="text-xs font-medium">{roleLabels[r].label}</span>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                        {roleLabels[r].badge}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-1 overflow-x-auto py-2 border-t border-slate-800/80 no-scrollbar">
          {activeRole !== 'CUSTOMER' ? (
            <>
              <button
                onClick={() => setCurrentTab('dashboard')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'dashboard' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Executive Dashboard
              </button>

              <button
                onClick={() => setCurrentTab('calendar')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'calendar' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                Schedule & Matrix
              </button>

              <button
                onClick={() => setCurrentTab('workflow')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'workflow' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                Operations Kanban
              </button>

              <button
                onClick={() => setCurrentTab('booking-engine')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'booking-engine' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                Client Booking Engine
              </button>

              <button
                onClick={() => setCurrentTab('staff')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'staff' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                Staff & Shifts
              </button>

              <button
                onClick={() => setCurrentTab('resources')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'resources' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                Resources & Rooms
              </button>

              <button
                onClick={() => setCurrentTab('crm')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'crm' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                Customer CRM
              </button>

              <button
                onClick={() => setCurrentTab('invoices')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'invoices' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Finance & Invoices
              </button>

              <button
                onClick={() => setCurrentTab('automations')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'automations' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Automations & SMS
              </button>

              <button
                onClick={() => setCurrentTab('api')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'api' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                Developer API
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setCurrentTab('customer-portal')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'customer-portal' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                My Bookings & Portal
              </button>
              <button
                onClick={() => setCurrentTab('booking-engine')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  currentTab === 'booking-engine' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                Book New Appointment
              </button>
            </>
          )}

          {/* Upwork Proposal & Architecture Spec Tab */}
          <button
            onClick={() => setCurrentTab('proposal-spec')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ml-auto border transition-all ${
              currentTab === 'proposal-spec'
                ? 'bg-purple-600 text-white border-purple-500 shadow-sm'
                : 'bg-purple-950/40 text-purple-300 border-purple-800/60 hover:bg-purple-900/60'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            Upwork Proposal & Architecture Blueprint
          </button>
        </div>

      </div>
    </header>
  );
};
