# Koi Spa Management System - Technical Specification & Context

## 1. Project Overview & Vision
This document outlines the architecture, data model, and business logic for a multi-tenant SaaS application tailored specifically for Spa Management. Unlike generic booking applications (e.g., AgendaPro), this system handles complex scheduling matrices involving Employees, Specialized Resources (rooms/machines), hierarchical service structures (Services, Add-ons, Combos), and specialized Spa CRM functionalities.

## 2. AI Agent Development Directives           
When generating code, writing scripts, or structuring logic for this project, the AI MUST adhere to the following strict constraints:
* Output all generated code strictly WITHOUT ANY inline or block comments.
* All console output, logging text, and terminal messages must be formatted strictly in lowercase and without any accents (e.g., `console.log("usuario creado con exito");`).
* Prioritize English for all variable names, database schemas, API routes, and technical logic.
* Assume a multi-tenant architecture by default (`tenant_id` on all applicable tables).

## 3. Core Domain Logic & Constraints

### 3.1 Scheduling Matrix (The Bottleneck Engine)
Booking a Spa appointment requires resolving a multi-dimensional availability conflict:
1.  **Time:** The specified time slot.
2.  **Employee:** An active professional capable of performing the requested service.
3.  **Resource (Optional but critical):** If a service requires a specific room (e.g., "Massage Room A") or equipment (e.g., "Laser Hair Removal Machine"), the system must lock that resource for the duration. An employee cannot be double-booked, and a resource cannot be double-booked.

### 3.2 Service Hierarchies
* **Base Service:** Has a fixed duration and base price.
* **Add-On:** A modifier attached to a Base Service. It can increase the price and/or increase the duration (e.g., Hot Stones: +$20, +15 mins).
* **Combo:** A pre-packaged sequence of Base Services sold at a fixed, overridden total price. The system must schedule them sequentially (e.g., 60m Massage followed immediately by 30m Facial) and allocate the respective resources and employees (which could be the same or different employees).

### 3.3 Financial Snapshots
To maintain historical financial integrity, the system must never join an historical invoice directly to the current `base_price` of a service in the catalog. All appointments and tickets must store a `price_snapshot` at the exact moment of creation or checkout.

5. System API Architecture (RESTful)
5.1 Appointments & Calendar Engine

GET /api/v1/appointments

Query params: start_date, end_date, employee_id, resource_id, status

POST /api/v1/appointments/calculate-availability

Payload: { service_ids: [], combo_ids: [], date: "YYYY-MM-DD" }

Logic: Returns available 15-minute time blocks by calculating intersection of employee schedules and required resource availability.

POST /api/v1/appointments

Payload logic: Must include client details, selected time, assigned employee, requested items (services/combos/add-ons), and required resources to generate the appointment_items sequence.

PATCH /api/v1/appointments/:id/status

Payload: { status: "checked_in" | "completed" | "no_show" }

5.2 CRM & Client Management

GET /api/v1/clients/:id/history

Returns complete appointment history, total lifetime value (LTV), and no-show strike count.

PUT /api/v1/clients/:id/medical

Updates medical_notes, skin_type, and allergies.

5.3 POS & Financials

POST /api/v1/checkout/appointment/:id

Logic: Transitions appointment payment_status to paid. Handles split payments (e.g., partial cash, partial card). Deducts any purchased retail items from products.stock_retail.

6. Required UI Modules
6.1 Calendar Module

The central hub for daily operations. Requires a grid view configurable by horizontal axes:

Employee View: Columns represent staff members.

Resource View: Columns represent specific rooms or equipment (crucial for maximizing utilization of expensive Spa assets).

Must support drag-and-drop rescheduling, triggering an immediate availability conflict check against the appointment_item_resources table.

6.2 Point of Sale (POS) Drawer

A sliding panel accessible directly from the Calendar when clicking an appointment.

Displays the pre-calculated total_amount based on price_snapshot.

Allows adding ad-hoc products from the catalog to the ticket.

Handles digital receipt generation.

6.3 CRM Panel

Detailed client view emphasizing safety and personalization:

Prominent warning flags for allergies or medical_notes.

Historical tracking of specific formulas (e.g., "Used 20% Salicylic Acid on last visit").