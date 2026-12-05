import { 
  IndustryType, Booking, Customer, Staff, Resource, Service, 
  Invoice, WorkflowTask, AutomationRule, ActivityLog, TimeSlot, BookingStatus, WorkflowStage
} from '../types';
import { industriesData, IndustryData } from '../data/mockData';

const STORAGE_PREFIX = 'nexus_ops_v1_';
const INDUSTRY_KEY = `${STORAGE_PREFIX}active_industry`;

export class StorageService {
  private static getIndustryKey(type: IndustryType): string {
    return `${STORAGE_PREFIX}data_${type}`;
  }

  public static getActiveIndustry(): IndustryType {
    const saved = localStorage.getItem(INDUSTRY_KEY);
    if (saved && (saved in industriesData)) {
      return saved as IndustryType;
    }
    return 'HEALTHCARE';
  }

  public static setActiveIndustry(type: IndustryType): void {
    localStorage.setItem(INDUSTRY_KEY, type);
    this.notifyUpdate();
  }

  public static getIndustryData(type?: IndustryType): IndustryData {
    const currentType = type || this.getActiveIndustry();
    const stored = localStorage.getItem(this.getIndustryKey(currentType));
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fallback to mock data if parse fails
      }
    }
    // Initialize with mock data
    const initial = industriesData[currentType];
    this.saveIndustryData(currentType, initial);
    return initial;
  }

  public static saveIndustryData(type: IndustryType, data: IndustryData): void {
    localStorage.setItem(this.getIndustryKey(type), JSON.stringify(data));
    this.notifyUpdate();
  }

  public static resetToDefaults(type?: IndustryType): void {
    const currentType = type || this.getActiveIndustry();
    this.saveIndustryData(currentType, industriesData[currentType]);
  }

  private static notifyUpdate(): void {
    window.dispatchEvent(new CustomEvent('nexus_data_updated'));
  }

  // --- BOOKINGS ---
  public static getBookings(): Booking[] {
    return this.getIndustryData().bookings;
  }

  public static getBookingById(id: string): Booking | undefined {
    return this.getBookings().find(b => b.id === id || b.bookingCode === id);
  }

  public static createBooking(bookingData: Omit<Booking, 'id' | 'bookingCode' | 'createdAt' | 'updatedAt' | 'checklist'>): Booking {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const id = `bk-${Date.now()}`;
    const codeNumber = Math.floor(1000 + Math.random() * 9000);
    const bookingCode = `NX-${codeNumber}`;
    const now = new Date().toISOString();

    const newBooking: Booking = {
      ...bookingData,
      id,
      bookingCode,
      checklist: [
        { id: `chk-${Date.now()}-1`, title: 'Client arrival & check-in verification', completed: false },
        { id: `chk-${Date.now()}-2`, title: 'Service execution & quality assessment', completed: false },
        { id: `chk-${Date.now()}-3`, title: 'Client satisfaction sign-off & invoice finalization', completed: false },
      ],
      createdAt: now,
      updatedAt: now,
    };

    data.bookings.unshift(newBooking);

    // Auto-create Workflow Task
    const newTask: WorkflowTask = {
      id: `tsk-${Date.now()}`,
      bookingId: id,
      bookingCode,
      customerName: newBooking.customerName,
      serviceName: newBooking.serviceName,
      stage: 'SCHEDULED',
      assignedStaffId: newBooking.staffId,
      assignedStaffName: newBooking.staffName,
      priority: newBooking.totalPrice > 250 ? 'HIGH' : 'MEDIUM',
      date: newBooking.date,
      time: newBooking.startTime,
      durationMinutes: newBooking.totalMinutes,
      checklist: newBooking.checklist,
      notes: newBooking.notes,
      tags: [newBooking.serviceCategory, 'New Booking']
    };
    data.workflowTasks.unshift(newTask);

    // Auto-create Invoice
    const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const taxRate = 0.08;
    const subtotal = newBooking.totalPrice;
    const tax = Number((subtotal * taxRate).toFixed(2));
    const total = Number((subtotal + tax).toFixed(2));

    const invoiceItems = [
      {
        id: `itm-${Date.now()}-1`,
        description: `${newBooking.serviceName} (${newBooking.totalMinutes} min)`,
        quantity: 1,
        unitPrice: newBooking.totalPrice - (newBooking.addons?.reduce((sum, a) => sum + a.price, 0) || 0),
        total: newBooking.totalPrice - (newBooking.addons?.reduce((sum, a) => sum + a.price, 0) || 0)
      },
      ...(newBooking.addons?.map((addon, idx) => ({
        id: `itm-${Date.now()}-addon-${idx}`,
        description: `Add-on: ${addon.name}`,
        quantity: 1,
        unitPrice: addon.price,
        total: addon.price
      })) || [])
    ];

    const newInvoice: Invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber,
      bookingId: id,
      customerId: newBooking.customerId,
      customerName: newBooking.customerName,
      customerEmail: newBooking.customerEmail,
      amountSubtotal: subtotal,
      taxAmount: tax,
      discountAmount: 0,
      totalAmount: total,
      status: newBooking.paymentStatus === 'PAID' ? 'PAID' : 'SENT',
      issueDate: newBooking.date,
      dueDate: newBooking.date,
      paidAt: newBooking.paymentStatus === 'PAID' ? now : undefined,
      items: invoiceItems
    };
    data.invoices.unshift(newInvoice);

    // Update Customer LTV & history
    const customer = data.customers.find(c => c.id === newBooking.customerId || c.email === newBooking.customerEmail);
    if (customer) {
      customer.totalBookings += 1;
      customer.totalSpend += newBooking.totalPrice;
      customer.lastBookingDate = newBooking.date;
    } else {
      // Create new customer record
      const newCust: Customer = {
        id: newBooking.customerId || `cust-${Date.now()}`,
        name: newBooking.customerName,
        email: newBooking.customerEmail,
        phone: newBooking.customerPhone,
        avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 50)}?w=150&auto=format&fit=crop&q=80`,
        totalSpend: newBooking.totalPrice,
        totalBookings: 1,
        lastBookingDate: newBooking.date,
        tags: ['New Client'],
        notes: newBooking.notes || 'Registered through online booking portal',
        vip: false,
        createdAt: now
      };
      data.customers.push(newCust);
    }

    // Add Activity Log
    data.activityLogs.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) + ' Today',
      type: 'BOOKING',
      message: `New booking ${bookingCode} created for ${newBooking.customerName} (${newBooking.serviceName})`,
      actorName: newBooking.customerName,
      actorRole: 'Customer',
      severity: 'SUCCESS'
    });

    this.saveIndustryData(currentType, data);
    return newBooking;
  }

  public static updateBookingStatus(id: string, status: BookingStatus, reason?: string): boolean {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const booking = data.bookings.find(b => b.id === id);
    if (!booking) return false;

    booking.status = status;
    booking.updatedAt = new Date().toISOString();
    if (reason) booking.cancellationReason = reason;

    // Sync task
    const task = data.workflowTasks.find(t => t.bookingId === id);
    if (task) {
      if (status === 'COMPLETED') task.stage = 'COMPLETED';
      if (status === 'IN_PROGRESS') task.stage = 'IN_PROGRESS';
    }

    data.activityLogs.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) + ' Today',
      type: 'BOOKING',
      message: `Booking ${booking.bookingCode} status updated to ${status}${reason ? ` (${reason})` : ''}`,
      actorName: 'System Ops',
      actorRole: 'Operations Admin',
      severity: status === 'CANCELLED' ? 'WARNING' : 'INFO'
    });

    this.saveIndustryData(currentType, data);
    return true;
  }

  public static rescheduleBooking(id: string, newDate: string, newStartTime: string, newEndTime: string): boolean {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const booking = data.bookings.find(b => b.id === id);
    if (!booking) return false;

    const oldDate = booking.date;
    const oldTime = booking.startTime;
    booking.rescheduledFrom = `${oldDate} ${oldTime}`;
    booking.date = newDate;
    booking.startTime = newStartTime;
    booking.endTime = newEndTime;
    booking.status = 'CONFIRMED';
    booking.updatedAt = new Date().toISOString();

    const task = data.workflowTasks.find(t => t.bookingId === id);
    if (task) {
      task.date = newDate;
      task.time = newStartTime;
      task.stage = 'SCHEDULED';
    }

    data.activityLogs.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) + ' Today',
      type: 'BOOKING',
      message: `Booking ${booking.bookingCode} rescheduled from ${oldDate} ${oldTime} to ${newDate} ${newStartTime}`,
      actorName: 'Customer Portal',
      actorRole: 'Customer',
      severity: 'INFO'
    });

    this.saveIndustryData(currentType, data);
    return true;
  }

  // --- CONFLICT DETECTION & AVAILABILITY ---
  public static checkBookingConflict(
    date: string, 
    startTime: string, 
    endTime: string, 
    staffId: string, 
    resourceId?: string, 
    excludeBookingId?: string
  ): { hasConflict: boolean; reason?: string; conflictingBooking?: Booking } {
    const bookings = this.getBookings().filter(b => 
      b.date === date && 
      b.status !== 'CANCELLED' && 
      b.id !== excludeBookingId
    );

    const parseMinutes = (t: string) => {
      const [h, m] = t.split(':').map(Number);
      return h * 60 + m;
    };

    const newStart = parseMinutes(startTime);
    const newEnd = parseMinutes(endTime);

    for (const b of bookings) {
      const bStart = parseMinutes(b.startTime);
      const bEnd = parseMinutes(b.endTime);

      // Check overlap
      const isOverlap = (newStart < bEnd && newEnd > bStart);
      if (isOverlap) {
        if (b.staffId === staffId) {
          return {
            hasConflict: true,
            reason: `Staff member ${b.staffName} is already booked from ${b.startTime} to ${b.endTime}.`,
            conflictingBooking: b
          };
        }
        if (resourceId && b.resourceId === resourceId) {
          return {
            hasConflict: true,
            reason: `Facility/Resource ${b.resourceName || 'Resource'} is already occupied from ${b.startTime} to ${b.endTime}.`,
            conflictingBooking: b
          };
        }
      }
    }

    return { hasConflict: false };
  }

  public static generateAvailableTimeSlots(
    service: Service,
    staff: Staff,
    dateStr: string,
    resourceId?: string
  ): TimeSlot[] {
    const slots: TimeSlot[] = [];
    const dateObj = new Date(dateStr);
    const dayOfWeek = dateObj.getDay();

    // Check if staff works on this day
    if (!staff.schedule.workingDays.includes(dayOfWeek)) {
      return [];
    }

    const parseMin = (t: string) => {
      const [h, m] = t.split(':').map(Number);
      return h * 60 + m;
    };
    const formatMin = (m: number) => {
      const h = Math.floor(m / 60).toString().padStart(2, '0');
      const min = (m % 60).toString().padStart(2, '0');
      return `${h}:${min}`;
    };

    const startMin = parseMin(staff.schedule.startTime);
    const endMin = parseMin(staff.schedule.endTime);
    const breakStart = staff.schedule.breakStart ? parseMin(staff.schedule.breakStart) : -1;
    const breakEnd = staff.schedule.breakEnd ? parseMin(staff.schedule.breakEnd) : -1;

    const totalDuration = service.durationMinutes + service.bufferBeforeMinutes + service.bufferAfterMinutes;
    const step = 30; // 30 minute slot stepping

    for (let cur = startMin; cur + service.durationMinutes <= endMin; cur += step) {
      const slotStartTime = formatMin(cur);
      const slotEndTime = formatMin(cur + service.durationMinutes);

      // Check break
      let isBreak = false;
      if (breakStart !== -1 && breakEnd !== -1) {
        if (cur < breakEnd && (cur + service.durationMinutes) > breakStart) {
          isBreak = true;
        }
      }

      if (isBreak) {
        slots.push({
          time: slotStartTime,
          available: false,
          conflictReason: 'Staff meal / scheduled break'
        });
        continue;
      }

      // Check conflict with other bookings
      const conflict = this.checkBookingConflict(dateStr, slotStartTime, slotEndTime, staff.id, resourceId);

      slots.push({
        time: slotStartTime,
        available: !conflict.hasConflict,
        conflictReason: conflict.reason
      });
    }

    return slots;
  }

  // --- WORKFLOW TASKS ---
  public static getWorkflowTasks(): WorkflowTask[] {
    return this.getIndustryData().workflowTasks;
  }

  public static updateWorkflowStage(taskId: string, newStage: WorkflowStage): boolean {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const task = data.workflowTasks.find(t => t.id === taskId);
    if (!task) return false;

    task.stage = newStage;

    // Sync booking status
    const booking = data.bookings.find(b => b.id === task.bookingId);
    if (booking) {
      if (newStage === 'COMPLETED') booking.status = 'COMPLETED';
      else if (newStage === 'IN_PROGRESS') booking.status = 'IN_PROGRESS';
      booking.updatedAt = new Date().toISOString();
    }

    data.activityLogs.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) + ' Today',
      type: 'BOOKING',
      message: `Operational Task for ${task.customerName} moved to stage [${newStage}]`,
      actorName: 'Operations Controller',
      actorRole: 'Ops Manager',
      severity: newStage === 'COMPLETED' ? 'SUCCESS' : 'INFO'
    });

    this.saveIndustryData(currentType, data);
    return true;
  }

  public static toggleTaskChecklist(taskId: string, checklistId: string): boolean {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const task = data.workflowTasks.find(t => t.id === taskId);
    if (!task) return false;

    const item = task.checklist.find(c => c.id === checklistId);
    if (!item) return false;

    item.completed = !item.completed;
    this.saveIndustryData(currentType, data);
    return true;
  }

  // --- STAFF ---
  public static getStaff(): Staff[] {
    return this.getIndustryData().staff;
  }

  public static updateStaff(staff: Staff): void {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const idx = data.staff.findIndex(s => s.id === staff.id);
    if (idx >= 0) {
      data.staff[idx] = staff;
    } else {
      data.staff.push(staff);
    }
    this.saveIndustryData(currentType, data);
  }

  // --- RESOURCES ---
  public static getResources(): Resource[] {
    return this.getIndustryData().resources;
  }

  public static updateResourceStatus(resourceId: string, status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE'): void {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const res = data.resources.find(r => r.id === resourceId);
    if (res) {
      res.status = status;
      this.saveIndustryData(currentType, data);
    }
  }

  // --- INVOICES ---
  public static getInvoices(): Invoice[] {
    return this.getIndustryData().invoices;
  }

  public static payInvoice(invoiceId: string): boolean {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const inv = data.invoices.find(i => i.id === invoiceId);
    if (!inv) return false;

    inv.status = 'PAID';
    inv.paidAt = new Date().toISOString();

    const booking = data.bookings.find(b => b.id === inv.bookingId);
    if (booking) {
      booking.paymentStatus = 'PAID';
    }

    data.activityLogs.unshift({
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) + ' Today',
      type: 'PAYMENT',
      message: `Invoice ${inv.invoiceNumber} paid in full ($${inv.totalAmount.toFixed(2)}) for ${inv.customerName}`,
      actorName: 'Payment Gateway',
      actorRole: 'Finance System',
      severity: 'SUCCESS'
    });

    this.saveIndustryData(currentType, data);
    return true;
  }

  // --- AUTOMATIONS ---
  public static getAutomationRules(): AutomationRule[] {
    return this.getIndustryData().automationRules;
  }

  public static toggleAutomationRule(id: string): void {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const rule = data.automationRules.find(r => r.id === id);
    if (rule) {
      rule.active = !rule.active;
      this.saveIndustryData(currentType, data);
    }
  }

  public static triggerAutomationTest(id: string): void {
    const data = this.getIndustryData();
    const currentType = this.getActiveIndustry();
    const rule = data.automationRules.find(r => r.id === id);
    if (rule) {
      rule.triggerCount += 1;
      rule.lastTriggeredAt = new Date().toISOString();
      data.activityLogs.unshift({
        id: `act-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) + ' Today',
        type: 'AUTOMATION',
        message: `Automation Triggered: [${rule.name}] via ${rule.channel} to ${rule.recipient}`,
        actorName: 'Automation Engine',
        actorRole: 'System',
        severity: 'INFO'
      });
      this.saveIndustryData(currentType, data);
    }
  }

  // --- ACTIVITY LOGS ---
  public static getActivityLogs(): ActivityLog[] {
    return this.getIndustryData().activityLogs;
  }
}
