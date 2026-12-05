import { 
  Service, Staff, Resource, Location, Booking, Customer, 
  Invoice, WorkflowTask, AutomationRule, ActivityLog, IndustryType 
} from '../types';

export interface IndustryData {
  name: string;
  tagline: string;
  icon: string;
  locations: Location[];
  services: Service[];
  staff: Staff[];
  resources: Resource[];
  bookings: Booking[];
  customers: Customer[];
  invoices: Invoice[];
  workflowTasks: WorkflowTask[];
  automationRules: AutomationRule[];
  activityLogs: ActivityLog[];
}

// Healthcare & Wellness Preset
const healthcareData: IndustryData = {
  name: 'Apex Health & Wellness Center',
  tagline: 'Multi-Specialty Clinical Practice & Diagnostic Facility',
  icon: 'Stethoscope',
  locations: [
    {
      id: 'loc-1',
      name: 'Downtown Medical Pavilion',
      address: '742 Evergreen Terrace, Suite 400',
      city: 'Metropolis',
      phone: '+1 (555) 349-2910',
      timezone: 'America/New_York (EST)',
      openHours: 'Mon - Sat: 08:00 - 20:00',
    },
    {
      id: 'loc-2',
      name: 'Westside Wellness Center',
      address: '1200 Horizon Blvd, Floor 2',
      city: 'Metropolis',
      phone: '+1 (555) 883-9201',
      timezone: 'America/New_York (EST)',
      openHours: 'Mon - Fri: 08:30 - 19:00',
    }
  ],
  services: [
    {
      id: 'srv-1',
      name: 'Comprehensive Health Assessment',
      category: 'Primary Care',
      durationMinutes: 45,
      price: 180,
      description: 'Complete physical examination, vital signs, systemic evaluation, and personalized preventive care roadmap.',
      icon: 'Activity',
      requiredResourceType: 'ROOM',
      requiredSkills: ['General Medicine', 'Diagnostics'],
      bufferBeforeMinutes: 10,
      bufferAfterMinutes: 10,
      color: '#3b82f6',
      active: true,
      addons: [
        { id: 'add-1', name: 'Comprehensive Blood Metabolic Panel', price: 65, durationMinutes: 10 },
        { id: 'add-2', name: '12-Lead Resting ECG', price: 45, durationMinutes: 10 },
        { id: 'add-3', name: 'Nutritional Consultation', price: 50, durationMinutes: 15 },
      ]
    },
    {
      id: 'srv-2',
      name: 'Cardiology Consultation & Ultrasound',
      category: 'Specialist Care',
      durationMinutes: 60,
      price: 260,
      description: 'Detailed cardiovascular risk analysis, echocardiogram evaluation, and heart performance metrics.',
      icon: 'HeartPulse',
      requiredResourceType: 'EQUIPMENT',
      requiredSkills: ['Cardiology', 'Ultrasound'],
      bufferBeforeMinutes: 15,
      bufferAfterMinutes: 15,
      color: '#ef4444',
      active: true,
      addons: [
        { id: 'add-4', name: 'Holter 24h Rhythm Monitor Setup', price: 110, durationMinutes: 15 },
        { id: 'add-5', name: 'Stress Echo Add-on', price: 95, durationMinutes: 20 },
      ]
    },
    {
      id: 'srv-3',
      name: 'Physical Therapy & Rehab Session',
      category: 'Rehabilitation',
      durationMinutes: 50,
      price: 140,
      description: 'Targeted neuromuscular rehabilitation, posture realignment, and active kinetic recovery.',
      icon: 'Zap',
      requiredResourceType: 'ROOM',
      requiredSkills: ['Physiotherapy', 'Rehab'],
      bufferBeforeMinutes: 5,
      bufferAfterMinutes: 10,
      color: '#10b981',
      active: true,
      addons: [
        { id: 'add-6', name: 'Dry Needling Therapy', price: 40, durationMinutes: 10 },
        { id: 'add-7', name: 'Cryotherapy Recovery Pack', price: 35, durationMinutes: 10 },
      ]
    },
    {
      id: 'srv-4',
      name: 'Advanced Dermatology Screening',
      category: 'Dermatology',
      durationMinutes: 30,
      price: 160,
      description: 'Digital dermoscopy mole mapping, skin barrier evaluation, and lesion diagnostic inspection.',
      icon: 'Sparkles',
      requiredResourceType: 'ROOM',
      requiredSkills: ['Dermatology'],
      bufferBeforeMinutes: 5,
      bufferAfterMinutes: 10,
      color: '#8b5cf6',
      active: true,
      addons: [
        { id: 'add-8', name: 'Liquid Nitrogen Cryo-Treatment', price: 75, durationMinutes: 10 },
        { id: 'add-9', name: 'Customized Medical Facial Serum', price: 55, durationMinutes: 5 },
      ]
    }
  ],
  staff: [
    {
      id: 'st-1',
      name: 'Dr. Sarah Jenkins, MD',
      email: 's.jenkins@apexhealth.org',
      phone: '+1 (555) 234-8901',
      role: 'Lead Physician',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
      skills: ['General Medicine', 'Diagnostics', 'Preventive Care'],
      hourlyRate: 150,
      rating: 4.9,
      locations: ['loc-1', 'loc-2'],
      schedule: {
        workingDays: [1, 2, 3, 4, 5],
        startTime: '08:30',
        endTime: '17:30',
        breakStart: '12:30',
        breakEnd: '13:30',
      },
      active: true,
      completedTasksCount: 142,
      utilizationPercentage: 88,
    },
    {
      id: 'st-2',
      name: 'Dr. Marcus Vance, FACC',
      email: 'm.vance@apexhealth.org',
      phone: '+1 (555) 432-8765',
      role: 'Cardiologist',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
      skills: ['Cardiology', 'Ultrasound', 'Diagnostics'],
      hourlyRate: 190,
      rating: 5.0,
      locations: ['loc-1'],
      schedule: {
        workingDays: [1, 2, 3, 4, 5, 6],
        startTime: '09:00',
        endTime: '18:00',
        breakStart: '13:00',
        breakEnd: '14:00',
      },
      active: true,
      completedTasksCount: 98,
      utilizationPercentage: 92,
    },
    {
      id: 'st-3',
      name: 'Elena Rostova, DPT',
      email: 'e.rostova@apexhealth.org',
      phone: '+1 (555) 789-0123',
      role: 'Senior Physical Therapist',
      avatar: 'https://images.unsplash.com/photo-1594824813591-2a061b409748?w=150&auto=format&fit=crop&q=80',
      skills: ['Physiotherapy', 'Rehab', 'Sports Medicine'],
      hourlyRate: 95,
      rating: 4.8,
      locations: ['loc-1', 'loc-2'],
      schedule: {
        workingDays: [1, 2, 3, 4, 5],
        startTime: '08:00',
        endTime: '16:30',
        breakStart: '12:00',
        breakEnd: '13:00',
      },
      active: true,
      completedTasksCount: 210,
      utilizationPercentage: 84,
    },
    {
      id: 'st-4',
      name: 'Dr. Chloe Aris, FAAD',
      email: 'c.aris@apexhealth.org',
      phone: '+1 (555) 901-2345',
      role: 'Consultant Dermatologist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      skills: ['Dermatology', 'Diagnostics'],
      hourlyRate: 160,
      rating: 4.9,
      locations: ['loc-2'],
      schedule: {
        workingDays: [2, 3, 4, 5, 6],
        startTime: '10:00',
        endTime: '19:00',
        breakStart: '14:00',
        breakEnd: '15:00',
      },
      active: true,
      completedTasksCount: 115,
      utilizationPercentage: 79,
    }
  ],
  resources: [
    {
      id: 'res-1',
      name: 'Clinical Suite 101 - Primary Exam',
      type: 'ROOM',
      locationId: 'loc-1',
      capacity: 3,
      status: 'AVAILABLE',
      description: 'Sterile exam suite with automated adjustable table, otoscope, vital monitors.',
      icon: 'Shield',
      features: ['HEPA Filtration', 'Automated Sanitization', 'Digital Screen']
    },
    {
      id: 'res-2',
      name: 'Echo Sonography Bay 2',
      type: 'EQUIPMENT',
      locationId: 'loc-1',
      capacity: 2,
      status: 'OCCUPIED',
      description: 'High-definition GE Vivid E95 4D Cardiovascular Ultrasound System.',
      icon: 'Cpu',
      features: ['4D Live Flow', 'Direct PACS Upload', 'Continuous ECG Sync']
    },
    {
      id: 'res-3',
      name: 'Active Rehab Gym & Motion Studio',
      type: 'ROOM',
      locationId: 'loc-1',
      capacity: 6,
      status: 'AVAILABLE',
      description: 'Resistance pulleys, balance training systems, electro-stimulation gear.',
      icon: 'Activity',
      features: ['Anti-Gravity Treadmill', 'Cryo Chamber Access', 'Motion Sensors']
    },
    {
      id: 'res-4',
      name: 'Dermoscopy & Laser Suite 3',
      type: 'ROOM',
      locationId: 'loc-2',
      capacity: 3,
      status: 'AVAILABLE',
      description: 'Polarized light dermatoscopes, cooling cryosurgical equipment.',
      icon: 'Sparkles',
      features: ['Cryo-Canister', 'HD Polarized Scope', 'Microscope Station']
    }
  ],
  customers: [
    {
      id: 'cust-1',
      name: 'David Sterling',
      email: 'd.sterling@acmecorp.com',
      phone: '+1 (555) 912-3041',
      company: 'Sterling Capital Ventures',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      totalSpend: 1420,
      totalBookings: 6,
      lastBookingDate: '2026-09-02',
      tags: ['VIP Executive', 'Annual Retainer', 'Cardio Focus'],
      notes: 'Requires early morning slots due to board meetings. Sensitive to latex.',
      address: '450 Park Avenue, NY',
      vip: true,
      createdAt: '2025-11-12'
    },
    {
      id: 'cust-2',
      name: 'Sophia Montgomery',
      email: 'sophia.m@montgomerylaw.com',
      phone: '+1 (555) 843-1122',
      company: 'Montgomery Legal Partners',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      totalSpend: 890,
      totalBookings: 4,
      lastBookingDate: '2026-08-28',
      tags: ['Physio Regular', 'Fast Check-in'],
      notes: 'Post-marathon recovery plan active.',
      address: '88 Lexington Way, NY',
      vip: false,
      createdAt: '2026-01-15'
    },
    {
      id: 'cust-3',
      name: 'Michael Chang',
      email: 'mchang@techfront.io',
      phone: '+1 (555) 431-7789',
      company: 'TechFront Systems',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      totalSpend: 620,
      totalBookings: 3,
      lastBookingDate: '2026-09-04',
      tags: ['Dermatology Care', 'Corporate Account'],
      notes: 'Follow up in 6 months for repeat skin check.',
      address: '10 Hudson Yards, NY',
      vip: false,
      createdAt: '2026-03-02'
    },
    {
      id: 'cust-4',
      name: 'Amanda Thorne',
      email: 'amanda.thorne@lifestylemag.net',
      phone: '+1 (555) 670-3490',
      company: 'Aura Media Group',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      totalSpend: 2150,
      totalBookings: 9,
      lastBookingDate: '2026-08-14',
      tags: ['VIP Elite', 'Wellness Advocate'],
      notes: 'Prefers Dr. Jenkins and Suite 101. Provide quarterly health dossier.',
      address: '220 Central Park South, NY',
      vip: true,
      createdAt: '2025-08-10'
    }
  ],
  bookings: [
    {
      id: 'bk-101',
      bookingCode: 'NX-9101',
      customerId: 'cust-1',
      customerName: 'David Sterling',
      customerEmail: 'd.sterling@acmecorp.com',
      customerPhone: '+1 (555) 912-3041',
      serviceId: 'srv-2',
      serviceName: 'Cardiology Consultation & Ultrasound',
      serviceCategory: 'Specialist Care',
      staffId: 'st-2',
      staffName: 'Dr. Marcus Vance, FACC',
      resourceId: 'res-2',
      resourceName: 'Echo Sonography Bay 2',
      locationId: 'loc-1',
      locationName: 'Downtown Medical Pavilion',
      date: '2026-09-05',
      startTime: '10:00',
      endTime: '11:00',
      totalMinutes: 60,
      totalPrice: 355,
      status: 'IN_PROGRESS',
      paymentStatus: 'PAID',
      paymentMethod: 'CREDIT_CARD',
      notes: 'Annual executive cardiovascular follow-up.',
      addons: [
        { id: 'add-5', name: 'Stress Echo Add-on', price: 95 }
      ],
      checklist: [
        { id: 'chk-1', title: 'Verify baseline medical questionnaire', completed: true },
        { id: 'chk-2', title: 'Calibrate Sonography Bay 2', completed: true },
        { id: 'chk-3', title: 'Capture 4D Doppler flow readings', completed: true },
        { id: 'chk-4', title: 'Review report with cardiologist & formulate plan', completed: false }
      ],
      createdAt: '2026-09-01T14:32:00Z',
      updatedAt: '2026-09-05T07:15:00Z'
    },
    {
      id: 'bk-102',
      bookingCode: 'NX-9102',
      customerId: 'cust-2',
      customerName: 'Sophia Montgomery',
      customerEmail: 'sophia.m@montgomerylaw.com',
      customerPhone: '+1 (555) 843-1122',
      serviceId: 'srv-3',
      serviceName: 'Physical Therapy & Rehab Session',
      serviceCategory: 'Rehabilitation',
      staffId: 'st-3',
      staffName: 'Elena Rostova, DPT',
      resourceId: 'res-3',
      resourceName: 'Active Rehab Gym & Motion Studio',
      locationId: 'loc-1',
      locationName: 'Downtown Medical Pavilion',
      date: '2026-09-05',
      startTime: '11:30',
      endTime: '12:20',
      totalMinutes: 50,
      totalPrice: 180,
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      paymentMethod: 'STRIPE',
      notes: 'Knee rehabilitation after marathon training.',
      addons: [
        { id: 'add-6', name: 'Dry Needling Therapy', price: 40 }
      ],
      checklist: [
        { id: 'chk-5', title: 'Evaluate knee joint range of motion', completed: false },
        { id: 'chk-6', title: 'Administer Dry Needling Therapy', completed: false },
        { id: 'chk-7', title: 'Log kinetic resistance stats', completed: false }
      ],
      createdAt: '2026-09-03T09:12:00Z',
      updatedAt: '2026-09-03T09:12:00Z'
    },
    {
      id: 'bk-103',
      bookingCode: 'NX-9103',
      customerId: 'cust-3',
      customerName: 'Michael Chang',
      customerEmail: 'mchang@techfront.io',
      customerPhone: '+1 (555) 431-7789',
      serviceId: 'srv-4',
      serviceName: 'Advanced Dermatology Screening',
      serviceCategory: 'Dermatology',
      staffId: 'st-4',
      staffName: 'Dr. Chloe Aris, FAAD',
      resourceId: 'res-4',
      resourceName: 'Dermoscopy & Laser Suite 3',
      locationId: 'loc-2',
      locationName: 'Westside Wellness Center',
      date: '2026-09-05',
      startTime: '14:00',
      endTime: '14:30',
      totalMinutes: 30,
      totalPrice: 160,
      status: 'CONFIRMED',
      paymentStatus: 'PENDING',
      paymentMethod: 'CASH_ON_SITE',
      notes: 'New mole check on upper shoulder.',
      addons: [],
      checklist: [
        { id: 'chk-8', title: 'High-res Dermoscopy scan', completed: false },
        { id: 'chk-9', title: 'Document digital photography record', completed: false }
      ],
      createdAt: '2026-09-04T11:45:00Z',
      updatedAt: '2026-09-04T11:45:00Z'
    },
    {
      id: 'bk-104',
      bookingCode: 'NX-9104',
      customerId: 'cust-4',
      customerName: 'Amanda Thorne',
      customerEmail: 'amanda.thorne@lifestylemag.net',
      customerPhone: '+1 (555) 670-3490',
      serviceId: 'srv-1',
      serviceName: 'Comprehensive Health Assessment',
      serviceCategory: 'Primary Care',
      staffId: 'st-1',
      staffName: 'Dr. Sarah Jenkins, MD',
      resourceId: 'res-1',
      resourceName: 'Clinical Suite 101 - Primary Exam',
      locationId: 'loc-1',
      locationName: 'Downtown Medical Pavilion',
      date: '2026-09-05',
      startTime: '15:30',
      endTime: '16:15',
      totalMinutes: 45,
      totalPrice: 245,
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      paymentMethod: 'CREDIT_CARD',
      notes: 'Quarterly VIP health review.',
      addons: [
        { id: 'add-1', name: 'Comprehensive Blood Metabolic Panel', price: 65 }
      ],
      checklist: [
        { id: 'chk-10', title: 'Review blood panel lab orders', completed: false },
        { id: 'chk-11', title: 'Comprehensive physical examination', completed: false },
        { id: 'chk-12', title: 'Generate quarterly health dossier', completed: false }
      ],
      createdAt: '2026-09-02T16:20:00Z',
      updatedAt: '2026-09-02T16:20:00Z'
    },
    {
      id: 'bk-105',
      bookingCode: 'NX-9098',
      customerId: 'cust-1',
      customerName: 'David Sterling',
      customerEmail: 'd.sterling@acmecorp.com',
      customerPhone: '+1 (555) 912-3041',
      serviceId: 'srv-1',
      serviceName: 'Comprehensive Health Assessment',
      serviceCategory: 'Primary Care',
      staffId: 'st-1',
      staffName: 'Dr. Sarah Jenkins, MD',
      resourceId: 'res-1',
      resourceName: 'Clinical Suite 101 - Primary Exam',
      locationId: 'loc-1',
      locationName: 'Downtown Medical Pavilion',
      date: '2026-09-02',
      startTime: '09:00',
      endTime: '09:45',
      totalMinutes: 45,
      totalPrice: 225,
      status: 'COMPLETED',
      paymentStatus: 'PAID',
      paymentMethod: 'CREDIT_CARD',
      notes: 'Pre-op diagnostic sign-off.',
      addons: [{ id: 'add-2', name: '12-Lead Resting ECG', price: 45 }],
      checklist: [
        { id: 'chk-13', title: 'Vital sign checks', completed: true },
        { id: 'chk-14', title: 'ECG Analysis', completed: true }
      ],
      createdAt: '2026-08-25T10:00:00Z',
      updatedAt: '2026-09-02T10:00:00Z'
    }
  ],
  invoices: [
    {
      id: 'inv-101',
      invoiceNumber: 'INV-2026-0891',
      bookingId: 'bk-101',
      customerId: 'cust-1',
      customerName: 'David Sterling',
      customerEmail: 'd.sterling@acmecorp.com',
      amountSubtotal: 355,
      taxAmount: 28.4,
      discountAmount: 0,
      totalAmount: 383.4,
      status: 'PAID',
      issueDate: '2026-09-01',
      dueDate: '2026-09-05',
      paidAt: '2026-09-01T14:32:00Z',
      items: [
        { id: 'itm-1', description: 'Cardiology Consultation & Ultrasound (60 min)', quantity: 1, unitPrice: 260, total: 260 },
        { id: 'itm-2', description: 'Stress Echo Add-on Protocol', quantity: 1, unitPrice: 95, total: 95 }
      ]
    },
    {
      id: 'inv-102',
      invoiceNumber: 'INV-2026-0892',
      bookingId: 'bk-102',
      customerId: 'cust-2',
      customerName: 'Sophia Montgomery',
      customerEmail: 'sophia.m@montgomerylaw.com',
      amountSubtotal: 180,
      taxAmount: 14.4,
      discountAmount: 18.0,
      totalAmount: 176.4,
      status: 'PAID',
      issueDate: '2026-09-03',
      dueDate: '2026-09-05',
      paidAt: '2026-09-03T09:15:00Z',
      items: [
        { id: 'itm-3', description: 'Physical Therapy & Rehab Session (50 min)', quantity: 1, unitPrice: 140, total: 140 },
        { id: 'itm-4', description: 'Dry Needling Therapy Add-on', quantity: 1, unitPrice: 40, total: 40 }
      ]
    },
    {
      id: 'inv-103',
      invoiceNumber: 'INV-2026-0893',
      bookingId: 'bk-103',
      customerId: 'cust-3',
      customerName: 'Michael Chang',
      customerEmail: 'mchang@techfront.io',
      amountSubtotal: 160,
      taxAmount: 12.8,
      discountAmount: 0,
      totalAmount: 172.8,
      status: 'SENT',
      issueDate: '2026-09-04',
      dueDate: '2026-09-05',
      items: [
        { id: 'itm-5', description: 'Advanced Dermatology Screening (30 min)', quantity: 1, unitPrice: 160, total: 160 }
      ]
    },
    {
      id: 'inv-104',
      invoiceNumber: 'INV-2026-0894',
      bookingId: 'bk-104',
      customerId: 'cust-4',
      customerName: 'Amanda Thorne',
      customerEmail: 'amanda.thorne@lifestylemag.net',
      amountSubtotal: 245,
      taxAmount: 19.6,
      discountAmount: 24.5,
      totalAmount: 240.1,
      status: 'PAID',
      issueDate: '2026-09-02',
      dueDate: '2026-09-05',
      paidAt: '2026-09-02T16:20:00Z',
      items: [
        { id: 'itm-6', description: 'Comprehensive Health Assessment (45 min)', quantity: 1, unitPrice: 180, total: 180 },
        { id: 'itm-7', description: 'Comprehensive Blood Metabolic Panel', quantity: 1, unitPrice: 65, total: 65 }
      ]
    }
  ],
  workflowTasks: [
    {
      id: 'tsk-1',
      bookingId: 'bk-101',
      bookingCode: 'NX-9101',
      customerName: 'David Sterling',
      serviceName: 'Cardiology Consultation & Ultrasound',
      stage: 'IN_PROGRESS',
      assignedStaffId: 'st-2',
      assignedStaffName: 'Dr. Marcus Vance, FACC',
      priority: 'HIGH',
      date: '2026-09-05',
      time: '10:00',
      durationMinutes: 60,
      checklist: [
        { id: 'c1', title: 'Pre-flight check Ultrasound Echo Sonography Bay 2', completed: true },
        { id: 'c2', title: 'Record left ventricular ejection fraction', completed: true },
        { id: 'c3', title: 'Export DICOM dataset to PACS server', completed: false }
      ],
      notes: 'Patient requested direct copy of ultrasound imaging.',
      tags: ['Cardiology', 'VIP Executive', 'Ultrasound']
    },
    {
      id: 'tsk-2',
      bookingId: 'bk-102',
      bookingCode: 'NX-9102',
      customerName: 'Sophia Montgomery',
      serviceName: 'Physical Therapy & Rehab Session',
      stage: 'PREPARATION',
      assignedStaffId: 'st-3',
      assignedStaffName: 'Elena Rostova, DPT',
      priority: 'MEDIUM',
      date: '2026-09-05',
      time: '11:30',
      durationMinutes: 50,
      checklist: [
        { id: 'c4', title: 'Sterilize dry needling kit', completed: true },
        { id: 'c5', title: 'Prepare resistance bands and foam roller station', completed: false }
      ],
      notes: 'Prepare anti-gravity treadmill calibration for 15 min session.',
      tags: ['Rehab', 'Knee Recovery']
    },
    {
      id: 'tsk-3',
      bookingId: 'bk-103',
      bookingCode: 'NX-9103',
      customerName: 'Michael Chang',
      serviceName: 'Advanced Dermatology Screening',
      stage: 'SCHEDULED',
      assignedStaffId: 'st-4',
      assignedStaffName: 'Dr. Chloe Aris, FAAD',
      priority: 'LOW',
      date: '2026-09-05',
      time: '14:00',
      durationMinutes: 30,
      checklist: [
        { id: 'c6', title: 'Confirm intake questionnaire', completed: false },
        { id: 'c7', title: 'Sanitize dermoscopy lenses', completed: false }
      ],
      notes: 'First time visitor for Westside location.',
      tags: ['Dermatology', 'Westside']
    },
    {
      id: 'tsk-4',
      bookingId: 'bk-104',
      bookingCode: 'NX-9104',
      customerName: 'Amanda Thorne',
      serviceName: 'Comprehensive Health Assessment',
      stage: 'SCHEDULED',
      assignedStaffId: 'st-1',
      assignedStaffName: 'Dr. Sarah Jenkins, MD',
      priority: 'HIGH',
      date: '2026-09-05',
      time: '15:30',
      durationMinutes: 45,
      checklist: [
        { id: 'c8', title: 'Review blood panel lab results prior to arrival', completed: true },
        { id: 'c9', title: 'Prepare VIP diagnostic dossier', completed: false }
      ],
      notes: 'VIP customer. Concierge meet & greet at reception.',
      tags: ['VIP Executive', 'Preventive']
    },
    {
      id: 'tsk-5',
      bookingId: 'bk-105',
      bookingCode: 'NX-9098',
      customerName: 'David Sterling',
      serviceName: 'Comprehensive Health Assessment',
      stage: 'COMPLETED',
      assignedStaffId: 'st-1',
      assignedStaffName: 'Dr. Sarah Jenkins, MD',
      priority: 'MEDIUM',
      date: '2026-09-02',
      time: '09:00',
      durationMinutes: 45,
      checklist: [
        { id: 'c10', title: 'Vital checks', completed: true },
        { id: 'c11', title: 'Post-consultation summary dispatched', completed: true }
      ],
      notes: 'Completed successfully. Full report delivered.',
      tags: ['Completed', 'Archived']
    }
  ],
  automationRules: [
    {
      id: 'aut-1',
      name: 'Instant Booking Confirmation SMS & Calendar Invite',
      description: 'Dispatches automated SMS confirmation with deep link and downloadable ICS calendar invite upon payment.',
      triggerType: 'BOOKING_CONFIRMED',
      channel: 'SMS',
      recipient: 'CUSTOMER',
      template: 'Hi {{customer_name}}, your booking {{booking_code}} for {{service_name}} with {{staff_name}} is confirmed for {{booking_date}} at {{booking_time}} at {{location_name}}. View pass: {{booking_url}}',
      active: true,
      triggerCount: 842,
      lastTriggeredAt: '2026-09-04T11:45:00Z'
    },
    {
      id: 'aut-2',
      name: '24-Hour Automated SMS & Email Appointment Reminder',
      description: 'Sends appointment preparation instructions and 1-click confirmation / reschedule link 24 hours prior.',
      triggerType: 'REMINDER_24H',
      channel: 'EMAIL',
      recipient: 'CUSTOMER',
      template: 'Dear {{customer_name}}, this is a friendly reminder of your appointment tomorrow at {{booking_time}} for {{service_name}}. Please arrive 10 minutes early. Need to adjust? {{reschedule_url}}',
      active: true,
      triggerCount: 1205,
      lastTriggeredAt: '2026-09-04T10:00:00Z'
    },
    {
      id: 'aut-3',
      name: 'Staff Operational Dispatch & Room Preparation Alert (1h Before)',
      description: 'Alerts assigned clinician and facilities manager 60 minutes before scheduled start time.',
      triggerType: 'SERVICE_STARTING_1H',
      channel: 'INTERNAL_NOTIFICATION',
      recipient: 'STAFF',
      template: 'OPS ALERT: {{customer_name}} arrives in 60 min for {{service_name}}. Assigned Room: {{resource_name}}. Please ensure checklist is initialized.',
      active: true,
      triggerCount: 780,
      lastTriggeredAt: '2026-09-05T09:00:00Z'
    },
    {
      id: 'aut-4',
      name: 'Post-Visit Feedback & Automated Invoice Dispatch',
      description: 'Sends formal tax invoice and 5-star Net Promoter Score survey 30 minutes after completion.',
      triggerType: 'SERVICE_COMPLETED',
      channel: 'EMAIL',
      recipient: 'CUSTOMER',
      template: 'Thank you for visiting {{business_name}}, {{customer_name}}! Your invoice {{invoice_number}} is attached. We would love your feedback: {{review_url}}',
      active: true,
      triggerCount: 654,
      lastTriggeredAt: '2026-09-02T10:30:00Z'
    }
  ],
  activityLogs: [
    {
      id: 'act-1',
      timestamp: '2026-09-05 09:58 AM',
      type: 'BOOKING',
      message: 'Booking NX-9101 (David Sterling) transitioned to IN_PROGRESS in Room Echo Sonography Bay 2.',
      actorName: 'Dr. Marcus Vance',
      actorRole: 'Specialist Staff',
      severity: 'SUCCESS'
    },
    {
      id: 'act-2',
      timestamp: '2026-09-05 09:15 AM',
      type: 'PAYMENT',
      message: 'Payment received $176.40 for Invoice INV-2026-0892 via Stripe Checkout.',
      actorName: 'System Gateway',
      actorRole: 'Automated Billing',
      severity: 'SUCCESS'
    },
    {
      id: 'act-3',
      timestamp: '2026-09-05 08:30 AM',
      type: 'RESOURCE',
      message: 'Clinical Suite 101 auto-sanitization cycle completed. Status updated to AVAILABLE.',
      actorName: 'Facilities Bot',
      actorRole: 'System',
      severity: 'INFO'
    },
    {
      id: 'act-4',
      timestamp: '2026-09-04 04:12 PM',
      type: 'AUTOMATION',
      message: 'Triggered 24-Hour Reminder SMS batch (14 recipients dispatched successfully).',
      actorName: 'Nexus Dispatcher',
      actorRole: 'Automation Worker',
      severity: 'INFO'
    },
    {
      id: 'act-5',
      timestamp: '2026-09-04 11:45 AM',
      type: 'BOOKING',
      message: 'New appointment NX-9103 booked by Michael Chang for Dermatology Screening.',
      actorName: 'Michael Chang',
      actorRole: 'Customer',
      severity: 'INFO'
    }
  ]
};

// Co-Working & Corporate Meeting Spaces Preset
const coworkingData: IndustryData = {
  name: 'Nexus Enterprise Workspaces & Labs',
  tagline: 'Premium Boardrooms, Creator Studios & Agile Workstations',
  icon: 'Building2',
  locations: [
    {
      id: 'loc-cw-1',
      name: 'Financial District Flagship',
      address: '100 Wall Street, Floor 14-16',
      city: 'New York',
      phone: '+1 (212) 555-0199',
      timezone: 'America/New_York (EST)',
      openHours: '24/7 Access for Members | Mon-Fri 08:00 - 19:00 for Guests',
    },
    {
      id: 'loc-cw-2',
      name: 'Silicon Alley Innovation Hub',
      address: '450 Broadway, Fl 5',
      city: 'New York',
      phone: '+1 (212) 555-0288',
      timezone: 'America/New_York (EST)',
      openHours: 'Mon - Sun: 07:00 - 22:00',
    }
  ],
  services: [
    {
      id: 'srv-cw-1',
      name: 'Executive Boardroom (Up to 16 Pax)',
      category: 'Meeting Spaces',
      durationMinutes: 60,
      price: 150,
      description: 'Ultra-HD Zoom Rooms integration, dual 85-inch digital whiteboards, acoustic dampening, and conference phone.',
      icon: 'Monitor',
      requiredResourceType: 'ROOM',
      requiredSkills: ['AV Operations', 'Hospitality'],
      bufferBeforeMinutes: 15,
      bufferAfterMinutes: 15,
      color: '#6366f1',
      active: true,
      addons: [
        { id: 'add-cw-1', name: 'Barista Coffee & Artisan Pastry Service', price: 45, durationMinutes: 0 },
        { id: 'add-cw-2', name: 'Dedicated On-Site AV Technician', price: 75, durationMinutes: 0 },
        { id: 'add-cw-3', name: 'Full Catering Lunch Package (Per Head)', price: 25, durationMinutes: 0 },
      ]
    },
    {
      id: 'srv-cw-2',
      name: '4K Broadcast Podcast & Media Studio',
      category: 'Creative Production',
      durationMinutes: 120,
      price: 240,
      description: 'Soundproof studio with Shure SM7B microphones, Blackmagic 4K cameras, and ATEM Mini live switcher.',
      icon: 'Video',
      requiredResourceType: 'ROOM',
      requiredSkills: ['Audio Engineering', 'Video Production'],
      bufferBeforeMinutes: 20,
      bufferAfterMinutes: 20,
      color: '#ec4899',
      active: true,
      addons: [
        { id: 'add-cw-4', name: 'Live Multi-Cam Switcher Sound Engineer', price: 120, durationMinutes: 0 },
        { id: 'add-cw-5', name: 'Same-Day Raw Audio/Video Render on SSD', price: 60, durationMinutes: 0 },
      ]
    },
    {
      id: 'srv-cw-3',
      name: 'Dedicated Private Team Suite (8 Desks)',
      category: 'Private Office',
      durationMinutes: 480, // Full day
      price: 450,
      description: 'Ergonomic Herman Miller chairs, standing motorized desks, private gigabit fiber line, and secure keycard lock.',
      icon: 'Briefcase',
      requiredResourceType: 'ROOM',
      requiredSkills: ['Office Management'],
      bufferBeforeMinutes: 30,
      bufferAfterMinutes: 30,
      color: '#f59e0b',
      active: true,
      addons: [
        { id: 'add-cw-6', name: 'Dedicated Server Rack Unit & Static IP', price: 80, durationMinutes: 0 },
        { id: 'add-cw-7', name: 'Executive Whiteboard & Brainstorming Kit', price: 30, durationMinutes: 0 },
      ]
    }
  ],
  staff: [
    {
      id: 'st-cw-1',
      name: 'Alexander Cole',
      email: 'a.cole@nexuswork.com',
      phone: '+1 (555) 777-1122',
      role: 'Operations & Community Director',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      skills: ['Office Management', 'Hospitality', 'Conflict Resolution'],
      hourlyRate: 65,
      rating: 4.95,
      locations: ['loc-cw-1', 'loc-cw-2'],
      schedule: {
        workingDays: [1, 2, 3, 4, 5],
        startTime: '08:00',
        endTime: '17:00',
      },
      active: true,
      completedTasksCount: 340,
      utilizationPercentage: 91,
    },
    {
      id: 'st-cw-2',
      name: 'Liam Sterling',
      email: 'l.sterling@nexuswork.com',
      phone: '+1 (555) 888-3344',
      role: 'Lead AV & Broadcast Engineer',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
      skills: ['AV Operations', 'Audio Engineering', 'Video Production'],
      hourlyRate: 85,
      rating: 4.9,
      locations: ['loc-cw-1'],
      schedule: {
        workingDays: [1, 2, 3, 4, 5, 6],
        startTime: '09:00',
        endTime: '18:00',
      },
      active: true,
      completedTasksCount: 180,
      utilizationPercentage: 86,
    }
  ],
  resources: [
    {
      id: 'res-cw-1',
      name: 'The Obsidian Boardroom (16 Pax)',
      type: 'ROOM',
      locationId: 'loc-cw-1',
      capacity: 16,
      status: 'AVAILABLE',
      description: 'Dual 85-inch 4K displays, Crestron unified conferencing, motorized privacy shades.',
      icon: 'Monitor',
      features: ['Zoom Rooms Certified', 'Fiber 10Gbps', 'Conference Audio Array']
    },
    {
      id: 'res-cw-2',
      name: 'Studio Gamma - Podcast & Video Suite',
      type: 'ROOM',
      locationId: 'loc-cw-1',
      capacity: 5,
      status: 'OCCUPIED',
      description: 'Sound-treated broadcast room with Blackmagic Pocket 6K rigs and dynamic RGB lighting.',
      icon: 'Mic',
      features: ['Sound Isolation Booth', 'Rodecaster Pro II', 'Teleprompter Kit']
    }
  ],
  customers: [
    {
      id: 'cust-cw-1',
      name: 'Rachel Zane',
      email: 'rachel@summitventures.co',
      phone: '+1 (555) 441-2099',
      company: 'Summit Venture Partners',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
      totalSpend: 4800,
      totalBookings: 14,
      lastBookingDate: '2026-09-04',
      tags: ['Enterprise Client', 'Weekly Boardroom', 'High Priority'],
      notes: 'Requires sparkling water and fruit platters for all boardroom bookings.',
      vip: true,
      createdAt: '2025-06-10'
    }
  ],
  bookings: [
    {
      id: 'bk-cw-1',
      bookingCode: 'NX-8810',
      customerId: 'cust-cw-1',
      customerName: 'Rachel Zane',
      customerEmail: 'rachel@summitventures.co',
      customerPhone: '+1 (555) 441-2099',
      serviceId: 'srv-cw-1',
      serviceName: 'Executive Boardroom (Up to 16 Pax)',
      serviceCategory: 'Meeting Spaces',
      staffId: 'st-cw-1',
      staffName: 'Alexander Cole',
      resourceId: 'res-cw-1',
      resourceName: 'The Obsidian Boardroom (16 Pax)',
      locationId: 'loc-cw-1',
      locationName: 'Financial District Flagship',
      date: '2026-09-05',
      startTime: '13:00',
      endTime: '15:00',
      totalMinutes: 120,
      totalPrice: 345,
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      paymentMethod: 'CREDIT_CARD',
      notes: 'Quarterly LP Investor Update Meeting.',
      addons: [
        { id: 'add-cw-1', name: 'Barista Coffee & Artisan Pastry Service', price: 45 }
      ],
      checklist: [
        { id: 'cw-c1', title: 'Setup Crestron Zoom Room Call link', completed: true },
        { id: 'cw-c2', title: 'Deliver coffee and pastry arrangement', completed: false }
      ],
      createdAt: '2026-09-01T10:00:00Z',
      updatedAt: '2026-09-01T10:00:00Z'
    }
  ],
  invoices: [
    {
      id: 'inv-cw-1',
      invoiceNumber: 'INV-CW-2026-012',
      bookingId: 'bk-cw-1',
      customerId: 'cust-cw-1',
      customerName: 'Rachel Zane',
      customerEmail: 'rachel@summitventures.co',
      amountSubtotal: 345,
      taxAmount: 27.6,
      discountAmount: 0,
      totalAmount: 372.6,
      status: 'PAID',
      issueDate: '2026-09-01',
      dueDate: '2026-09-05',
      paidAt: '2026-09-01T10:05:00Z',
      items: [
        { id: 'cw-i1', description: 'Executive Boardroom Rental (2 Hours)', quantity: 2, unitPrice: 150, total: 300 },
        { id: 'cw-i2', description: 'Barista Coffee & Artisan Pastry Service', quantity: 1, unitPrice: 45, total: 45 }
      ]
    }
  ],
  workflowTasks: [
    {
      id: 'cw-tsk-1',
      bookingId: 'bk-cw-1',
      bookingCode: 'NX-8810',
      customerName: 'Rachel Zane',
      serviceName: 'Executive Boardroom (Up to 16 Pax)',
      stage: 'PREPARATION',
      assignedStaffId: 'st-cw-1',
      assignedStaffName: 'Alexander Cole',
      priority: 'HIGH',
      date: '2026-09-05',
      time: '13:00',
      durationMinutes: 120,
      checklist: [
        { id: 'c-cw-1', title: 'Sanitize conference table & whiteboard', completed: true },
        { id: 'c-cw-2', title: 'Test dual 85-inch screens and wireless HDMI casting', completed: true },
        { id: 'c-cw-3', title: 'Deliver catering setup 10 min prior', completed: false }
      ],
      notes: 'Ensure LP presentation deck is test-cast from presentation laptop.',
      tags: ['Investor Meeting', 'VIP Corporate']
    }
  ],
  automationRules: [
    {
      id: 'cw-aut-1',
      name: 'Smart Access PIN Code Auto-Generation',
      description: 'Generates transient RFID/Digital door PIN code 30 minutes before booking start.',
      triggerType: 'BOOKING_CONFIRMED',
      channel: 'SMS',
      recipient: 'CUSTOMER',
      template: 'Hi {{customer_name}}, your room PIN code for {{resource_name}} is #8921. Active from {{booking_time}}. Enjoy your session!',
      active: true,
      triggerCount: 420,
      lastTriggeredAt: '2026-09-05T08:00:00Z'
    }
  ],
  activityLogs: [
    {
      id: 'cw-act-1',
      timestamp: '2026-09-05 08:45 AM',
      type: 'BOOKING',
      message: 'Boardroom Obsidian booked for Rachel Zane (Summit Ventures).',
      actorName: 'Alexander Cole',
      actorRole: 'Ops Manager',
      severity: 'INFO'
    }
  ]
};

// Field Service & Inspection Preset
const fieldServiceData: IndustryData = {
  name: 'Titan Pro Field Dispatch & Inspections',
  tagline: 'HVAC, Electrical, Energy Audits & Precision Technical Dispatch',
  icon: 'Wrench',
  locations: [
    {
      id: 'loc-fs-1',
      name: 'North Metro Fleet Operations Hub',
      address: '500 Logistics Parkway',
      city: 'Chicago',
      phone: '+1 (312) 555-8900',
      timezone: 'America/Chicago (CST)',
      openHours: '24/7 Dispatch Operations',
    }
  ],
  services: [
    {
      id: 'srv-fs-1',
      name: 'Commercial HVAC Diagnostic & System Tuning',
      category: 'Field Inspection',
      durationMinutes: 90,
      price: 220,
      description: 'Comprehensive pressure checks, thermal camera imaging, airflow efficiency verification, and coolant analysis.',
      icon: 'Tool',
      requiredResourceType: 'VEHICLE',
      requiredSkills: ['HVAC Certified', 'Electrical'],
      bufferBeforeMinutes: 30, // travel buffer
      bufferAfterMinutes: 30,
      color: '#0284c7',
      active: true,
      addons: [
        { id: 'add-fs-1', name: 'HEPA Filter Commercial Replacement Pack', price: 85, durationMinutes: 15 },
        { id: 'add-fs-2', name: 'Digital Thermal Efficiency Audit Certificate', price: 50, durationMinutes: 10 },
      ]
    },
    {
      id: 'srv-fs-2',
      name: 'Solar Inverter & Electrical Safety Audit',
      category: 'Energy Systems',
      durationMinutes: 120,
      price: 310,
      description: 'Thermal analysis of breaker panels, harmonic distortion testing, grounding certification.',
      icon: 'Zap',
      requiredResourceType: 'VEHICLE',
      requiredSkills: ['Master Electrician', 'Solar PV'],
      bufferBeforeMinutes: 30,
      bufferAfterMinutes: 30,
      color: '#eab308',
      active: true,
      addons: [
        { id: 'add-fs-3', name: 'Surge Protection Module Installation', price: 140, durationMinutes: 20 },
      ]
    }
  ],
  staff: [
    {
      id: 'st-fs-1',
      name: 'Hank Bradley',
      email: 'h.bradley@titanfield.com',
      phone: '+1 (312) 555-7811',
      role: 'Senior Master Technician',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
      skills: ['HVAC Certified', 'Electrical', 'Refrigeration'],
      hourlyRate: 110,
      rating: 4.95,
      locations: ['loc-fs-1'],
      schedule: {
        workingDays: [1, 2, 3, 4, 5],
        startTime: '07:30',
        endTime: '16:30',
      },
      active: true,
      completedTasksCount: 480,
      utilizationPercentage: 94,
    }
  ],
  resources: [
    {
      id: 'res-fs-1',
      name: 'Service Van Unit 04 (Ford Transit High-Roof)',
      type: 'VEHICLE',
      locationId: 'loc-fs-1',
      capacity: 2,
      status: 'AVAILABLE',
      description: 'Equipped with Flir Thermal Camera, manifold gauges, parts stock, refrigerant recovery unit.',
      icon: 'Truck',
      features: ['GPS Tracking', 'Mobile Power Inverter', 'On-board Nitrogen']
    }
  ],
  customers: [
    {
      id: 'cust-fs-1',
      name: 'Robert Hayes',
      email: 'rhayes@apexlogistics.com',
      phone: '+1 (312) 555-9012',
      company: 'Apex Logistics Warehousing',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      totalSpend: 3200,
      totalBookings: 8,
      lastBookingDate: '2026-09-01',
      tags: ['Commercial Warehouse', 'Quarterly Maintenance'],
      notes: 'Warehouse dock #4 access code is 5521.',
      vip: true,
      createdAt: '2025-04-18'
    }
  ],
  bookings: [
    {
      id: 'bk-fs-1',
      bookingCode: 'NX-7411',
      customerId: 'cust-fs-1',
      customerName: 'Robert Hayes',
      customerEmail: 'rhayes@apexlogistics.com',
      customerPhone: '+1 (312) 555-9012',
      serviceId: 'srv-fs-1',
      serviceName: 'Commercial HVAC Diagnostic & System Tuning',
      serviceCategory: 'Field Inspection',
      staffId: 'st-fs-1',
      staffName: 'Hank Bradley',
      resourceId: 'res-fs-1',
      resourceName: 'Service Van Unit 04 (Ford Transit High-Roof)',
      locationId: 'loc-fs-1',
      locationName: 'North Metro Fleet Operations Hub',
      date: '2026-09-05',
      startTime: '09:00',
      endTime: '10:30',
      totalMinutes: 90,
      totalPrice: 305,
      status: 'IN_PROGRESS',
      paymentStatus: 'PAID',
      paymentMethod: 'BANK_TRANSFER',
      notes: 'Cooling zone 3 in main warehouse experiencing 4-degree drift.',
      addons: [
        { id: 'add-fs-1', name: 'HEPA Filter Commercial Replacement Pack', price: 85 }
      ],
      checklist: [
        { id: 'fs-c1', title: 'Vehicle pre-trip safety checklist', completed: true },
        { id: 'fs-c2', title: 'Thermal scan of compressor banks', completed: true },
        { id: 'fs-c3', title: 'Replace HEPA filtration banks', completed: false }
      ],
      createdAt: '2026-09-02T08:00:00Z',
      updatedAt: '2026-09-05T08:50:00Z'
    }
  ],
  invoices: [
    {
      id: 'inv-fs-1',
      invoiceNumber: 'INV-FS-2026-44',
      bookingId: 'bk-fs-1',
      customerId: 'cust-fs-1',
      customerName: 'Robert Hayes',
      customerEmail: 'rhayes@apexlogistics.com',
      amountSubtotal: 305,
      taxAmount: 24.4,
      discountAmount: 0,
      totalAmount: 329.4,
      status: 'PAID',
      issueDate: '2026-09-02',
      dueDate: '2026-09-05',
      paidAt: '2026-09-02T10:00:00Z',
      items: [
        { id: 'fs-i1', description: 'Commercial HVAC Diagnostic & Tuning (90 min)', quantity: 1, unitPrice: 220, total: 220 },
        { id: 'fs-i2', description: 'Commercial HEPA Filter Replacement Pack', quantity: 1, unitPrice: 85, total: 85 }
      ]
    }
  ],
  workflowTasks: [
    {
      id: 'fs-tsk-1',
      bookingId: 'bk-fs-1',
      bookingCode: 'NX-7411',
      customerName: 'Robert Hayes',
      serviceName: 'Commercial HVAC Diagnostic & System Tuning',
      stage: 'IN_PROGRESS',
      assignedStaffId: 'st-fs-1',
      assignedStaffName: 'Hank Bradley',
      priority: 'HIGH',
      date: '2026-09-05',
      time: '09:00',
      durationMinutes: 90,
      checklist: [
        { id: 'c-fs-1', title: 'Inspect rooftop condenser coil unit', completed: true },
        { id: 'c-fs-2', title: 'Check subcooling and superheat pressures', completed: true },
        { id: 'c-fs-3', title: 'Sign off digital customer work order', completed: false }
      ],
      notes: 'Customer requires photo evidence of replaced filters.',
      tags: ['HVAC', 'Commercial', 'Field Service']
    }
  ],
  automationRules: [
    {
      id: 'fs-aut-1',
      name: 'Technician En-Route Live Geolocation SMS',
      description: 'Sends live ETA link to client when technician taps "En Route".',
      triggerType: 'SERVICE_STARTING_1H',
      channel: 'SMS',
      recipient: 'CUSTOMER',
      template: 'Hi {{customer_name}}, Hank from Titan Pro is en-route with Service Van Unit 04. Estimated arrival: {{booking_time}}. Track arrival: {{tracking_url}}',
      active: true,
      triggerCount: 312,
      lastTriggeredAt: '2026-09-05T08:30:00Z'
    }
  ],
  activityLogs: [
    {
      id: 'fs-act-1',
      timestamp: '2026-09-05 08:50 AM',
      type: 'STAFF',
      message: 'Hank Bradley arrived on site at Apex Logistics Warehouse.',
      actorName: 'Hank Bradley',
      actorRole: 'Senior Technician',
      severity: 'SUCCESS'
    }
  ]
};

// Salon & Luxury Spa Preset
const salonSpaData: IndustryData = {
  name: 'Aura Luxury Sanctuary & MedSpa',
  tagline: 'High-End Aesthetic Treatments, Hydrotherapy & Master Artistry',
  icon: 'Sparkles',
  locations: [
    {
      id: 'loc-sp-1',
      name: 'Beverly Hills Sanctuary',
      address: '9600 Wilshire Blvd, Penthouse Suite',
      city: 'Beverly Hills',
      phone: '+1 (310) 555-9800',
      timezone: 'America/Los_Angeles (PST)',
      openHours: 'Tue - Sun: 09:00 - 21:00',
    }
  ],
  services: [
    {
      id: 'srv-sp-1',
      name: 'Signature Hydro-Facial & 24K Gold Mask',
      category: 'Facial Aesthetics',
      durationMinutes: 75,
      price: 280,
      description: 'Deep vortex pore extraction, hyaluronic infusion, LED light therapy, and 24K cellular renewal mask.',
      icon: 'Sparkles',
      requiredResourceType: 'SUITE',
      requiredSkills: ['Master Esthetician', 'HydraFacial'],
      bufferBeforeMinutes: 10,
      bufferAfterMinutes: 15,
      color: '#f43f5e',
      active: true,
      addons: [
        { id: 'add-sp-1', name: 'Neck & Decollete Peptide Infusion', price: 65, durationMinutes: 15 },
        { id: 'add-sp-2', name: 'Lymphatic Drainage Massage', price: 50, durationMinutes: 15 },
      ]
    },
    {
      id: 'srv-sp-2',
      name: 'Deep Tissue Himalayan Salt Stone Therapy',
      category: 'Body Wellness',
      durationMinutes: 90,
      price: 240,
      description: 'Warm ionized salt stones, organic essential oils, and therapeutic trigger point tension release.',
      icon: 'Flame',
      requiredResourceType: 'SUITE',
      requiredSkills: ['Licensed Massage Therapist'],
      bufferBeforeMinutes: 10,
      bufferAfterMinutes: 15,
      color: '#d97706',
      active: true,
      addons: [
        { id: 'add-sp-3', name: 'Aromatherapy Lavender Scalp Ritual', price: 40, durationMinutes: 10 },
      ]
    }
  ],
  staff: [
    {
      id: 'st-sp-1',
      name: 'Camille Laurent',
      email: 'c.laurent@aurasanctuary.com',
      phone: '+1 (310) 555-3211',
      role: 'Master Esthetician',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      skills: ['Master Esthetician', 'HydraFacial', 'Chemical Peels'],
      hourlyRate: 120,
      rating: 5.0,
      locations: ['loc-sp-1'],
      schedule: {
        workingDays: [2, 3, 4, 5, 6, 0],
        startTime: '10:00',
        endTime: '19:00',
      },
      active: true,
      completedTasksCount: 520,
      utilizationPercentage: 96,
    }
  ],
  resources: [
    {
      id: 'res-sp-1',
      name: 'The Orchid VIP Hydro-Suite',
      type: 'SUITE',
      locationId: 'loc-sp-1',
      capacity: 2,
      status: 'AVAILABLE',
      description: 'Private waterfall shower, chromotherapy lighting, heated memory-foam treatment bed.',
      icon: 'Sparkles',
      features: ['Chroma Bath', 'Aromatherapy Diffusers', 'Bose Surround']
    }
  ],
  customers: [
    {
      id: 'cust-sp-1',
      name: 'Isabella Rossi',
      email: 'isabella@rossidesigns.com',
      phone: '+1 (310) 555-6677',
      company: 'Rossi Haute Couture',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      totalSpend: 5400,
      totalBookings: 18,
      lastBookingDate: '2026-09-03',
      tags: ['Diamond VIP', 'Red Carpet Prep'],
      notes: 'Prefers organic unscented oils and room temperature at 72F.',
      vip: true,
      createdAt: '2025-02-14'
    }
  ],
  bookings: [
    {
      id: 'bk-sp-1',
      bookingCode: 'NX-6601',
      customerId: 'cust-sp-1',
      customerName: 'Isabella Rossi',
      customerEmail: 'isabella@rossidesigns.com',
      customerPhone: '+1 (310) 555-6677',
      serviceId: 'srv-sp-1',
      serviceName: 'Signature Hydro-Facial & 24K Gold Mask',
      serviceCategory: 'Facial Aesthetics',
      staffId: 'st-sp-1',
      staffName: 'Camille Laurent',
      resourceId: 'res-sp-1',
      resourceName: 'The Orchid VIP Hydro-Suite',
      locationId: 'loc-sp-1',
      locationName: 'Beverly Hills Sanctuary',
      date: '2026-09-05',
      startTime: '11:00',
      endTime: '12:15',
      totalMinutes: 75,
      totalPrice: 345,
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      paymentMethod: 'CREDIT_CARD',
      notes: 'Pre-gala facial treatment.',
      addons: [
        { id: 'add-sp-1', name: 'Neck & Decollete Peptide Infusion', price: 65 }
      ],
      checklist: [
        { id: 'sp-c1', title: 'Prepare fresh warm towels and organic gold serum', completed: true },
        { id: 'sp-c2', title: 'Set room ambiance to Lavender Orchid', completed: false }
      ],
      createdAt: '2026-09-02T12:00:00Z',
      updatedAt: '2026-09-02T12:00:00Z'
    }
  ],
  invoices: [
    {
      id: 'inv-sp-1',
      invoiceNumber: 'INV-SP-2026-081',
      bookingId: 'bk-sp-1',
      customerId: 'cust-sp-1',
      customerName: 'Isabella Rossi',
      customerEmail: 'isabella@rossidesigns.com',
      amountSubtotal: 345,
      taxAmount: 27.6,
      discountAmount: 0,
      totalAmount: 372.6,
      status: 'PAID',
      issueDate: '2026-09-02',
      dueDate: '2026-09-05',
      paidAt: '2026-09-02T12:05:00Z',
      items: [
        { id: 'sp-i1', description: 'Signature Hydro-Facial & 24K Gold Mask', quantity: 1, unitPrice: 280, total: 280 },
        { id: 'sp-i2', description: 'Neck & Decollete Peptide Infusion', quantity: 1, unitPrice: 65, total: 65 }
      ]
    }
  ],
  workflowTasks: [
    {
      id: 'sp-tsk-1',
      bookingId: 'bk-sp-1',
      bookingCode: 'NX-6601',
      customerName: 'Isabella Rossi',
      serviceName: 'Signature Hydro-Facial & 24K Gold Mask',
      stage: 'PREPARATION',
      assignedStaffId: 'st-sp-1',
      assignedStaffName: 'Camille Laurent',
      priority: 'HIGH',
      date: '2026-09-05',
      time: '11:00',
      durationMinutes: 75,
      checklist: [
        { id: 'c-sp-1', title: 'Cold-press fresh organic botanical cleansers', completed: true },
        { id: 'c-sp-2', title: 'Calibrate HydraFacial vortex machine', completed: false }
      ],
      notes: 'Deliver glass of champagne upon conclusion.',
      tags: ['Diamond VIP', 'Aesthetics']
    }
  ],
  automationRules: [
    {
      id: 'sp-aut-1',
      name: 'VIP Client Arrival Champagne Greeting Alert',
      description: 'Alerts concierge staff immediately when VIP customer books or checks in.',
      triggerType: 'BOOKING_CONFIRMED',
      channel: 'INTERNAL_NOTIFICATION',
      recipient: 'STAFF',
      template: 'VIP ALERT: {{customer_name}} (Diamond Member) just confirmed for {{service_name}} with {{staff_name}}. Please prep Orchid Suite.',
      active: true,
      triggerCount: 290,
      lastTriggeredAt: '2026-09-05T07:30:00Z'
    }
  ],
  activityLogs: [
    {
      id: 'sp-act-1',
      timestamp: '2026-09-05 07:30 AM',
      type: 'BOOKING',
      message: 'VIP Booking confirmed for Isabella Rossi in Orchid VIP Hydro-Suite.',
      actorName: 'Camille Laurent',
      actorRole: 'Master Esthetician',
      severity: 'SUCCESS'
    }
  ]
};

export const industriesData: Record<IndustryType, IndustryData> = {
  HEALTHCARE: healthcareData,
  COWORKING: coworkingData,
  FIELD_SERVICE: fieldServiceData,
  SALON_SPA: salonSpaData,
};
