export type UserRole = 'SUPER_ADMIN' | 'OPS_MANAGER' | 'STAFF' | 'CUSTOMER';

export type IndustryType = 'HEALTHCARE' | 'COWORKING' | 'FIELD_SERVICE' | 'SALON_SPA';

export type BookingStatus = 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'RESCHEDULED' | 'NO_SHOW';

export type PaymentStatus = 'PAID' | 'PENDING' | 'REFUNDED' | 'PARTIAL';

export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
  durationMinutes?: number;
  description?: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  durationMinutes: number;
  price: number;
  description: string;
  icon: string;
  requiredResourceType?: string;
  requiredSkills: string[];
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
  color: string;
  active: boolean;
  addons?: ServiceAddon[];
}

export interface StaffSchedule {
  workingDays: number[]; // 0 = Sun, 1 = Mon ... 6 = Sat
  startTime: string; // "09:00"
  endTime: string; // "18:00"
  breakStart?: string; // "13:00"
  breakEnd?: string; // "14:00"
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  avatar: string;
  skills: string[];
  hourlyRate: number;
  rating: number;
  locations: string[];
  schedule: StaffSchedule;
  active: boolean;
  completedTasksCount?: number;
  utilizationPercentage?: number;
}

export type ResourceType = 'ROOM' | 'EQUIPMENT' | 'VEHICLE' | 'DESK' | 'SUITE';

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  locationId: string;
  capacity: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE';
  description: string;
  icon: string;
  features?: string[];
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  timezone: string;
  openHours: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface Booking {
  id: string;
  bookingCode: string; // e.g. "NX-9412"
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  serviceCategory: string;
  staffId: string;
  staffName: string;
  resourceId?: string;
  resourceName?: string;
  locationId: string;
  locationName: string;
  date: string; // "YYYY-MM-DD"
  startTime: string; // "10:00"
  endTime: string; // "11:00"
  totalMinutes: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: 'CREDIT_CARD' | 'STRIPE' | 'CASH_ON_SITE' | 'BANK_TRANSFER';
  notes?: string;
  addons: ServiceAddon[];
  checklist: ChecklistItem[];
  cancellationReason?: string;
  rescheduledFrom?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  avatar: string;
  totalSpend: number;
  totalBookings: number;
  lastBookingDate?: string;
  tags: string[];
  notes: string;
  address?: string;
  vip: boolean;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string; // "INV-2026-0081"
  bookingId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  amountSubtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  status: 'PAID' | 'DRAFT' | 'SENT' | 'OVERDUE' | 'REFUNDED';
  issueDate: string;
  dueDate: string;
  paidAt?: string;
  items: InvoiceItem[];
}

export type WorkflowStage = 'SCHEDULED' | 'PREPARATION' | 'IN_PROGRESS' | 'QUALITY_CHECK' | 'COMPLETED';

export interface WorkflowTask {
  id: string;
  bookingId: string;
  bookingCode: string;
  customerName: string;
  serviceName: string;
  stage: WorkflowStage;
  assignedStaffId: string;
  assignedStaffName: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  date: string;
  time: string;
  durationMinutes: number;
  checklist: ChecklistItem[];
  notes?: string;
  tags?: string[];
}

export type AutomationTriggerType = 
  | 'BOOKING_CONFIRMED'
  | 'REMINDER_24H'
  | 'SERVICE_STARTING_1H'
  | 'SERVICE_COMPLETED'
  | 'CANCELLED';

export interface AutomationRule {
  id: string;
  name: string;
  description: string;
  triggerType: AutomationTriggerType;
  channel: 'SMS' | 'EMAIL' | 'PUSH' | 'WEBHOOK' | 'INTERNAL_NOTIFICATION';
  recipient: 'CUSTOMER' | 'STAFF' | 'ADMIN';
  template: string;
  active: boolean;
  triggerCount: number;
  lastTriggeredAt?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  type: 'BOOKING' | 'STAFF' | 'PAYMENT' | 'RESOURCE' | 'SYSTEM' | 'AUTOMATION';
  message: string;
  actorName: string;
  actorRole: string;
  severity: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
}

export interface AnalyticsMetric {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  conflictReason?: string;
  staffAvailable?: boolean;
  resourceAvailable?: boolean;
}
