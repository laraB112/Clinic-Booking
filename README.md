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

4. Open `http://localhost:3000` in your browser. The appointments management page is available at `/appointments`.

No environment variables are required. The appointments page accesses its data directly from `lib/appointments.ts`, avoiding an additional HTTP request. PATCH and DELETE requests use relative URLs, which the browser resolves against the current origin. This allows the application to work on different ports without port-specific configuration.

To run the application on another port, use:

```bash
npm run dev -- -p 3001
```

## Data Storage

The project does not use a database. Appointment data is stored in an in-memory array in `lib/appointments.ts`.

The array is kept on `globalThis` so the appointments page and API routes share the same copy. This ensures that bookings created through the API are also reflected on the appointments page.

The data is not persistent and resets whenever the server process restarts.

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

The `date` must be a valid calendar date (for example, `2027-02-30` is rejected) and cannot be earlier than today. Today is determined using the server's local date, and bookings for the current date are allowed.

### Clinic Hours

The clinic has no fixed opening hours defined in the API. Any valid `HH:MM` time is accepted, and appointments are checked for overlaps with other active bookings.

### Allowed Statuses

- `pending`
- `confirmed`
- `cancelled`

New appointments are assigned the `pending` status by default.

## API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/api/appointments` | Retrieve all appointments | 200 |
| POST | `/api/appointments` | Create a new appointment | 201 |
| GET | `/api/appointments/[id]` | Retrieve an appointment by ID | 200 |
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

The API validates the required fields, checks slot availability, generates a unique ID, and creates the appointment with a `pending` status.

### Update an Appointment

**PATCH** `/api/appointments/1`

```json
{
  "status": "confirmed"
}
```

Only the appointment status can be updated. Allowed values are `pending`, `confirmed`, and `cancelled`.

## Double-Booking Prevention (409 Conflict)

Each visit lasts 30 minutes. The API prevents active appointments on the same date from overlapping.

- Appointments with `pending` or `confirmed` statuses occupy their time slots.
- Cancelled appointments free their time slots.
- When creating an appointment, the API checks whether its 30-minute duration overlaps an existing active appointment on the same date.
- When reactivating a cancelled appointment, the API checks availability again to ensure the slot has not been taken in the meantime.

For example, if an active appointment starts at `10:00` and ends at `10:30`:

| Requested Time | Result |
|---|---|
| `09:30` | Allowed, because it ends exactly when the existing appointment begins |
| `09:45` | 409, because it overlaps the existing appointment |
| `10:00` | 409, because it uses the same slot |
| `10:05` | 409, because it starts during the existing appointment |
| `10:30` | Allowed, because it starts when the existing appointment ends |

If a conflict is detected, the API returns `409 Conflict` without creating a duplicate booking or changing the existing appointment's status.

## Error Handling

| Status Code | Description |
|---|---|
| 400 | Invalid JSON, missing fields, invalid field values, or a date in the past |
| 404 | Appointment ID not found or invalid |
| 409 | Requested appointment slot is already taken |

## Appointments Management Page

The project also includes an appointments management page at `/appointments`.

It allows Dr. Rana to:

- View all appointments in a table.
- Change appointment statuses.
- Delete appointments.

The page retrieves appointment data directly from `lib/appointments.ts`. It uses the API for status updates and deletions. If a request fails, a friendly error message is displayed instead of leaving the user without feedback.

## Running the Production Build

To check the project for production-build errors, run:

```bash
npm run build
```