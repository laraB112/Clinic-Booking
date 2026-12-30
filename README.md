# Clinic Booking REST API

A REST API built with Next.js 16 and TypeScript for managing appointments at a dental clinic. The API allows patients to create and manage bookings while preventing double bookings for the same date and time.

## Tech Stack

- Next.js 16
- TypeScript
- React
- REST API
- Node.js
- In-memory data storage

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Data Storage

The project does not use a database. Appointment data is stored in an in-memory array in:

`lib/appointments.ts`

The data resets when the development server restarts.

## Appointment Structure

Each appointment contains the following fields:

| Field | Type | Description |
|---|---|---|
| `id` | number | Unique appointment ID |
| `patient` | string | Patient's name |
| `service` | string | Requested dental service |
| `date` | string | Appointment date (`YYYY-MM-DD`) |
| `time` | string | Appointment time (`HH:MM`) |
| `status` | string | Current appointment status |

### Allowed Statuses

- `pending`
- `confirmed`
- `cancelled`

New appointments are assigned the `pending` status by default.

## API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/api/appointments` | Get all appointments | 200 |
| POST | `/api/appointments` | Create a new appointment | 201 |
| GET | `/api/appointments/[id]` | Get an appointment by ID | 200 |
| PATCH | `/api/appointments/[id]` | Update an appointment's status | 200 |
| DELETE | `/api/appointments/[id]` | Delete an appointment | 204 |

## Example Requests

### Create an Appointment

**POST** `/api/appointments`

```json
{
  "patient": "Maya Haddad",
  "service": "Cleaning",
  "date": "2027-01-05",
  "time": "10:00"
}
```

The API validates the required fields, checks whether the requested slot is available, and creates the appointment with a `pending` status.

### Update an Appointment

**PATCH** `/api/appointments/1`

```json
{
  "status": "confirmed"
}
```

Only the appointment status can be updated.

## Double-Booking Prevention (409 Conflict)

The API prevents two active appointments from using the same date and time.

- Appointments with `pending` or `confirmed` statuses occupy their time slots.
- Cancelled appointments free their time slots.
- When creating an appointment, the API checks whether another active appointment already uses the requested slot.
- When reactivating a cancelled appointment, the API checks again to make sure the slot has not been taken in the meantime.

If a conflict is detected, the API returns `409 Conflict` without saving the conflicting booking or changing the cancelled appointment's status.

## Error Handling

| Status Code | Description |
|---|---|
| 400 | Missing or invalid request fields |
| 404 | Appointment ID not found or invalid |
| 409 | Requested appointment slot is already taken |

## Bonus: Appointments Management Page

The project also includes an appointments page at:

`/appointments`

It allows Dr. Rana to:

- View all appointments in a table.
- Change an appointment's status.
- Delete an appointment.

The page communicates with the REST API to retrieve and manage appointment data.

## Running the Production Build

To check the project for production-build errors, run:

```bash
npm run build
```