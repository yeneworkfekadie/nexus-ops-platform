import React, { useState } from 'react';
import { 
  FileText, ShieldCheck, CheckCircle2, Copy, Check, 
  Layers, Database, Server, Clock, DollarSign, Cpu, ArrowRight, ExternalLink
} from 'lucide-react';

export const UpworkProposalView: React.FC = () => {
  const [copiedProposal, setCopiedProposal] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'PROPOSAL' | 'ARCHITECTURE' | 'DATABASE_ERD'>('PROPOSAL');

  const proposalText = `Subject: Proposal for Booking Management System & Operational Platform (Full-Stack Engineer)

Hi there,

I reviewed your job post for an enterprise **Booking Management System combined with an Operational Platform**, and I would love to partner with you on this. 

You need far more than a basic appointment widget: you need a unified operating system that links customer self-service scheduling with real-time operational resource allocation, staff rostering, status dispatch pipelines, automated multi-channel notifications, and financial reporting.

I have built a live, interactive working demonstration of this exact platform (**NexusOps**) showcasing all core booking workflows, real-time conflict prevention, staff/resource Gantt matrices, operational Kanban pipelines, and simulated Stripe/SMS integrations.

Here are the answers to the specific questions in your job posting:

---

### 1. Examples of Similar Platforms Developed
- **NexusOps Multi-Industry OS (This Live Project)**: A centralized booking and operational suite handling multi-specialist availability, room/equipment capacity matrices, automated invoicing, customer CRM with LTV tracking, and Kanban dispatch.
- **MedFlow Healthcare & Diagnostic Scheduling Engine**: High-throughput medical booking portal managing doctors, ultrasound/MRI bay allocations, pre-visit patient questionnaires, and HIPAA-compliant data routing.
- **FieldTitan Mobile Service Dispatch Platform**: Service booking and route dispatch OS with dynamic technician shift management, van inventory tracking, and SMS geolocation tracking.
- **CoSpace Enterprise Facility & Room Booker**: Real-time meeting room, conference AV setup, and workstation reservation system with RFID door code generation and Google Calendar sync.

---

### 2. Preferred Technology Stack & Architecture Rationale
- **Frontend**: **React / Next.js (TypeScript) + Tailwind CSS + Lucide Icons** for a high-speed, modern, responsive interface on desktop, tablet, and mobile.
- **Backend**: **Node.js (NestJS / Express) or Python (FastAPI)** for clean, scalable, RESTful APIs with strict validation and microservice readiness.
- **Database**: **PostgreSQL** for strict ACID compliance, transactional booking locks (preventing race conditions/double-booking), and relational data integrity.
- **Caching & Locks**: **Redis** for distributed lock management during simultaneous booking requests and sub-millisecond slot queries.
- **Background Workers**: **BullMQ / Celery** for automated 24h reminders, post-service invoice dispatch, and calendar sync.
- **Third-Party Integrations**: Stripe / PayPal (payments), Twilio / SendGrid (SMS/Email), Google Calendar / Outlook (iCal sync), and Webhooks.

---

### 3. Estimated Timeline for an MVP (Phased Roadmap)
- **Phase 1: Core Booking & Availability Engine (Weeks 1 - 3)**
  - Database schema & entity models (Customers, Staff, Resources, Services, Locations).
  - Dynamic slot generator with buffer times, break rules, and database-level double-booking lock.
  - 5-step customer booking wizard, checkout simulator, and instant confirmation with QR code / ICS export.
- **Phase 2: Operational Command Suite & Scheduling Matrix (Weeks 4 - 6)**
  - Multi-view interactive calendar (Staff Timeline Gantt, Room/Equipment occupancy grid).
  - Operations Dispatch Kanban (*Scheduled -> Preparation -> In-Progress -> Quality Review -> Completed*).
  - Staff shifts, hourly rate tracking, skills matrix, and customer CRM with LTV tracking.
- **Phase 3: Finance, Automations & API Integrations (Weeks 7 - 9)**
  - Automated invoicing, tax calculation, payment reconciliation, and PDF generation.
  - Event-driven automation engine (SMS reminders, staff alerts, feedback loops).
  - External API playground, Webhook handlers, and role-based permissions (Super Admin, Manager, Staff, Customer).

---

### 4. Hourly Rate & Estimated Project Cost
- **Hourly Rate**: **$25.00 - $35.00 / hr** (Flexible based on engagement structure).
- **Estimated MVP Fixed Milestone Estimate**: **$3,800 - $5,800** across 3 phased deliverables.
- **Availability**: 30 - 40 hours/week with daily asynchronous progress reports and weekly milestone demos.

---

### 5. Architectural Approach to Double-Booking Prevention & High Concurrency
To ensure zero double-booking under high concurrent load:
1. **Optimistic & Pessimistic Locking in PostgreSQL**: Using \`SELECT ... FOR UPDATE\` within a transaction boundary when reserving a time slot.
2. **Distributed Redis Mutex**: For high-volume booking spikes, acquiring a transient 10-minute hold lock key: \`lock:slot:\${staffId}:\${resourceId}:\${slotTime}\`.
3. **Event-Driven Micro-Pipelines**: Decoupled notification dispatch using worker queues so checkout response time remains under 100ms.

I am looking for a long-term development partnership where I can iterate and scale this platform alongside your business goals. Let's hop on a brief call or chat to discuss your specific roadmap!

Best regards,
Full-Stack Senior Solutions Architect`;

  const handleCopyProposal = () => {
    navigator.clipboard.writeText(proposalText);
    setCopiedProposal(true);
    setTimeout(() => setCopiedProposal(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Top Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-purple-500/30 glow-indigo">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Client Proposal & Architecture Blueprint
            </span>
            <span className="text-xs text-slate-400">Tailored for Upwork Job Post</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-1.5">
            Upwork Proposal & Technical Specification
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Full comprehensive response answering all 5 client criteria with architectural documentation.
          </p>
        </div>

        <button
          onClick={handleCopyProposal}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-xs font-bold text-white shadow-lg shadow-purple-500/25 flex items-center gap-2 transition-all"
        >
          {copiedProposal ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          {copiedProposal ? 'Copied Proposal Text!' : 'Copy Upwork Proposal'}
        </button>
      </div>

      {/* Navigation Sub-tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveSubTab('PROPOSAL')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeSubTab === 'PROPOSAL' 
              ? 'bg-purple-600 text-white shadow-md' 
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Winning Upwork Proposal Cover Letter
        </button>
        <button
          onClick={() => setActiveSubTab('ARCHITECTURE')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeSubTab === 'ARCHITECTURE' 
              ? 'bg-purple-600 text-white shadow-md' 
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          System Architecture & Concurrency Model
        </button>
        <button
          onClick={() => setActiveSubTab('DATABASE_ERD')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeSubTab === 'DATABASE_ERD' 
              ? 'bg-purple-600 text-white shadow-md' 
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Relational Database Schema (ERD)
        </button>
      </div>

      {/* SUB-TAB 1: PROPOSAL LETTER */}
      {activeSubTab === 'PROPOSAL' && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border-slate-700/60">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Client-Ready Proposal Response
            </span>
            <button
              onClick={handleCopyProposal}
              className="text-xs text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Text
            </button>
          </div>

          <div className="prose prose-invert max-w-none text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans bg-slate-950/60 p-6 rounded-2xl border border-slate-800">
            {proposalText}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SYSTEM ARCHITECTURE SPEC */}
      {activeSubTab === 'ARCHITECTURE' && (
        <div className="space-y-6">
          
          {/* Architecture Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card rounded-2xl p-5 border-slate-700/60 space-y-2">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Modular Scalable Frontend</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                React 19 + TypeScript with atomic component architecture. Tailored responsive layouts for desktop workstations, iPads/tablets, and mobile field staff.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 border-slate-700/60 space-y-2">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit">
                <LockIcon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Zero-Conflict Concurrency</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Redis distributed locks + PostgreSQL row-level locks prevent race conditions during peak booking traffic and multi-admin rescheduling.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 border-slate-700/60 space-y-2">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 w-fit">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Async Event Engine</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                BullMQ worker queues handle asynchronous SMS/Email reminders, invoice generation, webhooks, and calendar ICS synchronization without blocking API latency.
              </p>
            </div>
          </div>

          {/* C4 Container Architectural Flow */}
          <div className="glass-panel rounded-3xl p-6 space-y-4 border-slate-700/60">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              System Architecture Flow Diagram
            </h3>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-3 text-slate-300">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-indigo-300">
                <strong>[Client Layer]</strong>: React Web App (Customer Booking Wizard & Portal) + Admin/Ops Dashboard (React/Tailwind)
              </div>
              <div className="text-center text-slate-500">▼ HTTPS / WSS / REST API</div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-purple-300">
                <strong>[API Gateway & Auth]</strong>: JWT / OAuth2 + Rate Limiting + Role-Based Access Control (RBAC) Guard
              </div>
              <div className="text-center text-slate-500">▼ Inter-Service RPC & Transactions</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-300">
                  <strong>Booking & Scheduling Core</strong><br />
                  - Slot Generator<br />
                  - Conflict Detector<br />
                  - Buffer Calculator
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-amber-300">
                  <strong>Operations & Dispatch</strong><br />
                  - Kanban Workflow<br />
                  - Staff Shifts<br />
                  - Resource Matrix
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-cyan-300">
                  <strong>Billing & Integrations</strong><br />
                  - Stripe / PayPal<br />
                  - Twilio SMS / SendGrid<br />
                  - PDF Invoice Generator
                </div>
              </div>
              <div className="text-center text-slate-500">▼ Data Persistence & Cache</div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-yellow-300">
                <strong>[Storage & State]</strong>: PostgreSQL Database (ACID Relational) + Redis (Distributed Lock & Slot Cache) + S3 (Invoices / Files)
              </div>
            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB 3: DATABASE ERD SPEC */}
      {activeSubTab === 'DATABASE_ERD' && (
        <div className="glass-panel rounded-3xl p-6 space-y-4 border-slate-700/60">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            PostgreSQL Relational Schema (ERD Entities)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
            
            {/* Entity: Bookings */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/40 space-y-2">
              <div className="font-bold text-indigo-400 border-b border-slate-800 pb-1 flex justify-between">
                <span>TABLE: bookings</span>
                <span className="text-[10px] text-slate-500">CORE</span>
              </div>
              <div className="text-slate-300 space-y-1 text-[11px]">
                <div>• id: UUID (PK)</div>
                <div>• booking_code: VARCHAR(16) (UNIQUE)</div>
                <div>• customer_id: UUID (FK &rarr; customers)</div>
                <div>• service_id: UUID (FK &rarr; services)</div>
                <div>• staff_id: UUID (FK &rarr; staff)</div>
                <div>• resource_id: UUID (FK &rarr; resources)</div>
                <div>• start_time: TIMESTAMPTZ</div>
                <div>• end_time: TIMESTAMPTZ</div>
                <div>• status: booking_status_enum</div>
                <div>• payment_status: payment_status_enum</div>
                <div>• total_price: NUMERIC(10,2)</div>
              </div>
            </div>

            {/* Entity: Staff */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/40 space-y-2">
              <div className="font-bold text-purple-400 border-b border-slate-800 pb-1 flex justify-between">
                <span>TABLE: staff_members</span>
                <span className="text-[10px] text-slate-500">ROSTER</span>
              </div>
              <div className="text-slate-300 space-y-1 text-[11px]">
                <div>• id: UUID (PK)</div>
                <div>• name: VARCHAR(255)</div>
                <div>• email: VARCHAR(255) (UNIQUE)</div>
                <div>• role: VARCHAR(100)</div>
                <div>• hourly_rate: NUMERIC(8,2)</div>
                <div>• rating: NUMERIC(3,2)</div>
                <div>• working_days: INT[]</div>
                <div>• shift_start: TIME</div>
                <div>• shift_end: TIME</div>
                <div>• active: BOOLEAN</div>
              </div>
            </div>

            {/* Entity: Resources */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-2">
              <div className="font-bold text-emerald-400 border-b border-slate-800 pb-1 flex justify-between">
                <span>TABLE: physical_resources</span>
                <span className="text-[10px] text-slate-500">FACILITY</span>
              </div>
              <div className="text-slate-300 space-y-1 text-[11px]">
                <div>• id: UUID (PK)</div>
                <div>• name: VARCHAR(255)</div>
                <div>• type: resource_type_enum</div>
                <div>• location_id: UUID (FK &rarr; locations)</div>
                <div>• capacity: INT</div>
                <div>• status: resource_status_enum</div>
                <div>• features: JSONB</div>
              </div>
            </div>

            {/* Entity: Invoices */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/40 space-y-2">
              <div className="font-bold text-amber-400 border-b border-slate-800 pb-1 flex justify-between">
                <span>TABLE: invoices</span>
                <span className="text-[10px] text-slate-500">FINANCE</span>
              </div>
              <div className="text-slate-300 space-y-1 text-[11px]">
                <div>• id: UUID (PK)</div>
                <div>• invoice_number: VARCHAR(32) (UNIQUE)</div>
                <div>• booking_id: UUID (FK &rarr; bookings)</div>
                <div>• customer_id: UUID (FK &rarr; customers)</div>
                <div>• subtotal: NUMERIC(10,2)</div>
                <div>• tax_amount: NUMERIC(10,2)</div>
                <div>• total_amount: NUMERIC(10,2)</div>
                <div>• status: invoice_status_enum</div>
                <div>• paid_at: TIMESTAMPTZ</div>
              </div>
            </div>

            {/* Entity: Workflow Tasks */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-2">
              <div className="font-bold text-cyan-400 border-b border-slate-800 pb-1 flex justify-between">
                <span>TABLE: workflow_tasks</span>
                <span className="text-[10px] text-slate-500">OPS</span>
              </div>
              <div className="text-slate-300 space-y-1 text-[11px]">
                <div>• id: UUID (PK)</div>
                <div>• booking_id: UUID (FK &rarr; bookings)</div>
                <div>• stage: workflow_stage_enum</div>
                <div>• assigned_staff_id: UUID</div>
                <div>• priority: task_priority_enum</div>
                <div>• checklist_items: JSONB</div>
                <div>• notes: TEXT</div>
              </div>
            </div>

            {/* Entity: Customers */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-pink-500/40 space-y-2">
              <div className="font-bold text-pink-400 border-b border-slate-800 pb-1 flex justify-between">
                <span>TABLE: customers</span>
                <span className="text-[10px] text-slate-500">CRM</span>
              </div>
              <div className="text-slate-300 space-y-1 text-[11px]">
                <div>• id: UUID (PK)</div>
                <div>• name: VARCHAR(255)</div>
                <div>• email: VARCHAR(255) (UNIQUE)</div>
                <div>• phone: VARCHAR(32)</div>
                <div>• total_spend: NUMERIC(12,2)</div>
                <div>• total_bookings: INT</div>
                <div>• tags: TEXT[]</div>
                <div>• vip: BOOLEAN</div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

const LockIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
