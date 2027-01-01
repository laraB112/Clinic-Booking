# Clinic Booking REST API

A REST API built with Next.js 16 and TypeScript for managing appointments at a dental clinic. It allows patients to create and manage bookings while preventing overlapping appointments.

## Tech Stack

- Next.js 16
- TypeScript
- React
- REST API
- Node.js
- In-memory data storage

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/laraB112/Clinic-Booking
   cd Clinic-Booking
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser. The appointments page is at `/appointments`.

## Data Storage

The project does not use a database. Appointment data is stored in an in-memory array in:

`lib/appointments.ts`

The array is kept on `globalThis` so the appointments page and API routes use the same copy. This way, when a booking is created through the API, it also appears on the appointments page.

The data resets whenever the server process restarts.

## Appointment Structure

Each appointment contains the following fields:

| Field | Type | Description |
|---|---|---|
| `id` | number | Unique appointment ID |
| `patient` | string | Patient's name |
| `service` | string | Requested dental service |
| `date` | string | Appointment date (`YYYY-MM-DD`) |
| `time` | string | Appointment time (`HH:MM`, 24-hour format) |
| `status` | string | Current appointment status |

The `patient` and `service` fields must each contain at least one Unicode letter. Letters from different languages, including Arabic, are supported.

The `date` must be a real calendar date (for example, `2027-02-30` is rejected) and cannot be earlier than today. "Today" is based on the server's local date. Booking for today's date is allowed.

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

The API validates the required fields, checks whether the requested slot is available, generates an ID, and creates the appointment with a `pending` status.

### Update an Appointment

**PATCH** `/api/appointments/1`

```json
{
  "status": "confirmed"
}
```

Only the appointment status can be updated. Allowed values are `pending`, `confirmed`, and `cancelled`.

## Double-Booking Prevention (409 Conflict)

Every visit lasts 30 minutes. The API prevents two active appointments on the same date from overlapping.

- Appointments with `pending` or `confirmed` statuses occupy their time slots.
- Cancelled appointments free their time slots.
- When creating an appointment, the API checks whether its 30-minute visit overlaps another active appointment on the same date.
- When reactivating a cancelled appointment, the API checks again to make sure the slot has not been taken in the meantime.

For example, if a `10:00` appointment is active (it lasts until `10:30`):

| Requested time | Result |
|---|---|
| `09:30` | Allowed, because it ends exactly at `10:00` |
| `09:45` | 409, because it overlaps the start of the `10:00` visit |
| `10:00` | 409, the same slot |
| `10:05` | 409, because it starts during the `10:00` visit |
| `10:30` | Allowed, because it starts exactly when the `10:00` visit ends |

If a conflict is detected, the API returns `409 Conflict` without creating a duplicate booking or changing the existing appointment's status.

## Error Handling

| Status Code | Description |
|---|---|
| 400 | Invalid JSON, missing fields, invalid field values, or a date in the past |
| 404 | Appointment ID not found or invalid |
| 409 | Requested appointment slot is already taken |

## Bonus: Appointments Management Page

The project also includes an appointments page at:

`/appointments`

It allows Dr. Rana to:

- View all appointments in a table.
- Change an appointment's status.
- Delete an appointment.
The page gets the appointment data directly from lib/appointments.ts. It uses the API to update appointment statuses and delete appointments.

## Running the Production Build

To check the project for production-build errors, run:

```bash
npm run build
```