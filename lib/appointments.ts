export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export type Appointment = {
  id: number;
  patient: string;
  service: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  status: AppointmentStatus;
};
const seed: Appointment[] = [
  {
    id: 1,
    patient: "Maya Haddad",
    service: "Cleaning",
    date: "2027-01-05",
    time: "10:00",
    status: "pending",
  },
  {
    id: 2,
    patient: "Karim Nassar",
    service: "Filling",
    date: "2027-01-05",
    time: "11:00",
    status: "confirmed",
  },
  {
    id: 3,
    patient: "Lea Khoury",
    service: "Whitening",
    date: "2027-01-05",
    time: "14:30",
    status: "pending",
  },
  {
    id: 4,
    patient: "Georges Saad",
    service: "Root Canal",
    date: "2027-01-06",
    time: "09:00",
    status: "confirmed",
  },
  {
    id: 5,
    patient: "Nour Fares",
    service: "Check-up",
    date: "2027-01-06",
    time: "10:00",
    status: "cancelled",
  },
  {
    id: 6,
    patient: "Rami Aoun",
    service: "Extraction",
    date: "2027-01-07",
    time: "12:00",
    status: "pending",
  },
];
const globalStore = globalThis as typeof globalThis & { appointments?: Appointment[] };
export const appointments: Appointment[] = (globalStore.appointments ??= seed);

export const VISIT_LENGTH_MINUTES = 30;

export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function isSlotTaken(date: string, time: string): boolean {
  const requestedStart = timeToMinutes(time);

  return appointments.some((appointment) => {
    if (appointment.date !== date || appointment.status === "cancelled") {
      return false;
    }
    const existingStart = timeToMinutes(appointment.time);
    return (
      requestedStart < existingStart + VISIT_LENGTH_MINUTES &&
      existingStart < requestedStart + VISIT_LENGTH_MINUTES
    );
  });
}
