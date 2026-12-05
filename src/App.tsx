import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { DashboardOverview } from './components/admin/DashboardOverview';
import { OperationsCalendar } from './components/admin/OperationsCalendar';
import { OperationsWorkflowKanban } from './components/admin/OperationsWorkflowKanban';
import { BookingWizard } from './components/booking/BookingWizard';
import { StaffManager } from './components/admin/StaffManager';
import { ResourceManager } from './components/admin/ResourceManager';
import { CustomerCRM } from './components/admin/CustomerCRM';
import { FinanceInvoicing } from './components/admin/FinanceInvoicing';
import { AutomationsNotifications } from './components/admin/AutomationsNotifications';
import { ApiIntegrationsExplorer } from './components/admin/ApiIntegrationsExplorer';
import { CustomerPortal } from './components/customer/CustomerPortal';
// import { UpworkProposalView } from './components/proposal/UpworkProposalView';
import { StorageService } from './services/storageService';
import { UserRole, IndustryType, ActivityLog, Booking } from './types';

export function App() {
  const [activeRole, setActiveRole] = useState<UserRole>('SUPER_ADMIN');
  const [activeIndustry, setActiveIndustry] = useState<IndustryType>(() => StorageService.getActiveIndustry());
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => StorageService.getActivityLogs());

  // Listen to live updates across the application
  useEffect(() => {
    const handleUpdate = () => {
      setActivityLogs([...StorageService.getActivityLogs()]);
    };

    window.addEventListener('nexus_data_updated', handleUpdate);
    return () => window.removeEventListener('nexus_data_updated', handleUpdate);
  }, []);

  // When switching to customer role, default to customer portal
  useEffect(() => {
    if (activeRole === 'CUSTOMER' && currentTab !== 'booking-engine' && currentTab !== 'proposal-spec') {
      setCurrentTab('customer-portal');
    } else if (activeRole !== 'CUSTOMER' && currentTab === 'customer-portal') {
      setCurrentTab('dashboard');
    }
  }, [activeRole]);

  const handleOpenNewBooking = () => {
    setCurrentTab('booking-engine');
  };

  const handleBookingComplete = (booking: Booking) => {
    // Booking completed successfully
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Top Navigation & Role Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        activeIndustry={activeIndustry}
        setActiveIndustry={(ind) => {
          setActiveIndustry(ind);
          StorageService.setActiveIndustry(ind);
        }}
        activityLogs={activityLogs}
        onOpenNewBooking={handleOpenNewBooking}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-16">
        {currentTab === 'dashboard' && (
          <DashboardOverview onNavigateTab={(tab) => setCurrentTab(tab)} />
        )}

        {currentTab === 'calendar' && (
          <OperationsCalendar onOpenNewBooking={handleOpenNewBooking} />
        )}

        {currentTab === 'workflow' && (
          <OperationsWorkflowKanban />
        )}

        {currentTab === 'booking-engine' && (
          <BookingWizard 
            onBookingComplete={handleBookingComplete}
            onCancel={() => setCurrentTab('calendar')}
          />
        )}

        {currentTab === 'staff' && (
          <StaffManager />
        )}

        {currentTab === 'resources' && (
          <ResourceManager />
        )}

        {currentTab === 'crm' && (
          <CustomerCRM />
        )}

        {currentTab === 'invoices' && (
          <FinanceInvoicing />
        )}

        {currentTab === 'automations' && (
          <AutomationsNotifications />
        )}

        {currentTab === 'api' && (
          <ApiIntegrationsExplorer />
        )}

        {currentTab === 'customer-portal' && (
          <CustomerPortal onOpenBookingWizard={handleOpenNewBooking} />
        )}

        
      </main>

      {/* Sleek Enterprise Footer */}
      <footer className="bg-slate-900/80 border-t border-slate-800/80 py-6 px-4 text-center text-xs text-slate-500 no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">Nexus<span className="text-indigo-400">Ops</span></span>
            <span>•</span>
            <span>Enterprise Booking & Operations Management Platform</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span className="text-emerald-400 font-semibold">● All Systems Operational</span>
            <span>PostgreSQL + Redis Locking Enabled</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
