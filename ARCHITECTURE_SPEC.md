# NexusOps Technical Architecture & System Specification

## 1. System Architecture Overview

NexusOps is a high-availability, modular enterprise booking management system and operational execution platform. It is engineered with a separation of concerns between client-side interactions, business logic orchestration, transactional scheduling engines, and asynchronous message workers.

```mermaid
graph TD
    subgraph Client Layer
        A1[Customer Web Portal / Mobile Web]
        A2[Operations Command Admin Web App]
        A3[Field Staff Mobile Dashboard]
    end

    subgraph API Gateway & Security
        B[API Gateway / Nginx Reverse Proxy]
        B1[JWT & RBAC Authorization Guard]
        B2[Rate Limiting & DDoS Shield]
    end

    subgraph Application Services
        C1[Booking & Availability Engine]
        C2[Operations & Kanban Dispatch Service]
        C3[Staff Roster & Shift Service]
        C4[Resource & Facility Matrix Service]
        C5[Finance & Invoicing Engine]
        C6[Automations & Notification Dispatcher]
    end

    subgraph Data & Cache Tier
        D1[(PostgreSQL Primary Database)]
        D2[(Redis Cache & Distributed Lock Manager)]
        D3[(Cloud Storage / S3 PDF & Media)]
        D4[BullMQ / Redis Async Job Queue]
    end

    subgraph Third-Party Providers
        E1[Stripe / PayPal Gateway]
        E2[Twilio SMS & SendGrid Email API]
        E3[Google Calendar / Outlook iCal Sync]
    end

    A1 --> B
    A2 --> B
    A3 --> B
    B --> B1 --> B2
    B2 --> C1
    B2 --> C2
    B2 --> C3
    B2 --> C4
    B2 --> C5
    B2 --> C6

    C1 --> D1
    C1 --> D2
    C2 --> D1
    C3 --> D1
    C4 --> D1
    C5 --> D1
    C5 --> D3
    C6 --> D4

    D4 --> E2
    C5 --> E1
    C1 --> E3
```

---

## 2. Double-Booking Prevention & Concurrency Protocol

To guarantee zero double-booking under high concurrent load (e.g., hundreds of users booking slots simultaneously):

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer / Client
    participant Gateway as API Gateway
    participant Lock as Redis Distributed Lock (Redlock)
    participant Engine as Booking Engine
    participant DB as PostgreSQL (ACID)
    participant Worker as BullMQ Async Worker

    Customer->>Gateway: POST /api/v1/bookings (Selected Slot)
    Gateway->>Engine: Validate Payload & Availability
    Engine->>Lock: Acquire Transient Mutex (Key: slot:staffId:resourceId:date:time, TTL: 600s)
    
    alt Slot is already locked or booked
        Lock-->>Engine: Lock Denied (Conflict Detected)
        Engine-->>Gateway: 409 Conflict ("Slot is currently reserved by another client")
        Gateway-->>Customer: Show Slot Unavailable Warning
    else Lock Acquired Successfully
        Lock-->>Engine: Lock Granted (Token: 0x9f82)
        Engine->>DB: BEGIN TRANSACTION (SELECT ... FOR UPDATE)
        DB->>DB: INSERT INTO bookings, invoices, workflow_tasks
        DB-->>Engine: COMMIT TRANSACTION (Success)
        Engine->>Lock: Release Transient Lock
        Engine->>Worker: Dispatch Event (BOOKING_CONFIRMED)
        Worker->>Customer: Send Instant SMS Confirmation & Calendar Invite
        Engine-->>Gateway: 201 Created (Booking Code & QR Pass)
        Gateway-->>Customer: Instant Booking Confirmation
    end
```

---

## 3. Relational Database Schema (PostgreSQL ERD)

```mermaid
erDiagram
    LOCATIONS ||--o{ RESOURCES : contains
    LOCATIONS ||--o{ STAFF_LOCATIONS : assigns
    STAFF ||--o{ STAFF_LOCATIONS : belongs_to
    STAFF ||--o{ BOOKINGS : assigned_to
    CUSTOMERS ||--o{ BOOKINGS : places
    SERVICES ||--o{ BOOKINGS : books
    RESOURCES ||--o{ BOOKINGS : allocates
    BOOKINGS ||--|| INVOICES : generates
    BOOKINGS ||--|| WORKFLOW_TASKS : tracks

    LOCATIONS {
        uuid id PK
        varchar name
        varchar address
        varchar city
        varchar timezone
        varchar open_hours
    }

    STAFF {
        uuid id PK
        varchar name
        varchar email
        varchar role
        numeric hourly_rate
        numeric rating
        jsonb schedule
        text[] skills
        boolean active
    }

    RESOURCES {
        uuid id PK
        varchar name
        varchar type
        uuid location_id FK
        int capacity
        varchar status
        jsonb features
    }

    SERVICES {
        uuid id PK
        varchar name
        varchar category
        int duration_minutes
        numeric price
        int buffer_before
        int buffer_after
        jsonb addons
        boolean active
    }

    CUSTOMERS {
        uuid id PK
        varchar name
        varchar email
        varchar phone
        numeric total_spend
        int total_bookings
        text[] tags
        boolean vip
    }

    BOOKINGS {
        uuid id PK
        varchar booking_code
        uuid customer_id FK
        uuid service_id FK
        uuid staff_id FK
        uuid resource_id FK
        date booking_date
        time start_time
        time end_time
        numeric total_price
        varchar status
        varchar payment_status
        jsonb checklist
    }

    INVOICES {
        uuid id PK
        varchar invoice_number
        uuid booking_id FK
        uuid customer_id FK
        numeric subtotal
        numeric tax_amount
        numeric total_amount
        varchar status
        timestamp paid_at
    }

    WORKFLOW_TASKS {
        uuid id PK
        uuid booking_id FK
        varchar stage
        uuid assigned_staff_id FK
        varchar priority
        jsonb checklist
        text notes
    }
```

---

## 4. Role-Based Access Control (RBAC) Matrix

| Feature / Module | Super Admin | Operations Manager | Service Staff | Customer / Client |
|---|---|---|---|---|
| **Executive Analytics & Revenue KPIs** | Full Read/Write | Full Read | None | None |
| **Schedule & Multi-Staff Matrix** | Full Access | Full Access | View Assigned | None |
| **Kanban Dispatch & Checklists** | Full Control | Full Control | Update Checklist/Stage | None |
| **Staff & Shift Management** | Full CRUD | Edit Rosters/Shifts | View Own Shift | None |
| **Resource & Equipment Overrides** | Full Control | Status Toggle | View Status | None |
| **Customer CRM & LTV** | Full Access | View & Add Notes | View Assigned Client | View Own Profile |
| **Finance & Invoicing Engine** | View/Export/Reconcile | View Invoices | None | View Own Receipt |
| **Automations & SMS Engine** | Full Edit/Triggers | View Triggers | None | Receive Notifications |
| **Self-Service Booking Wizard** | Create on Behalf | Create on Behalf | Create on Behalf | Full Self-Service |
| **Reschedule & Cancellation** | Override Any | Manage Policy | None | Self-Service (Policy Enforced) |

---

## 5. Scalability, Security & Production Deployment

### Production Deployment Strategy:
- **Frontend Hosting**: Vercel / Cloudflare Pages (Edge network CDN with <20ms global TTFB).
- **Backend API**: Docker containers on AWS ECS Fargate or Google Cloud Run (Autoscaling from 2 to 20+ instances based on CPU/traffic).
- **Database**: Managed PostgreSQL (AWS RDS Multi-AZ or Supabase) with automated daily snapshots and connection pooling (PgBouncer).
- **Caching**: AWS ElastiCache for Redis (Cluster mode with in-memory persistence).
- **Security Compliance**:
  - TLS 1.3 encryption in transit.
  - AES-256 encryption at rest.
  - OWASP Top 10 mitigation & parameterized SQL queries.
  - JWT token rotation with HTTP-only secure cookies.
