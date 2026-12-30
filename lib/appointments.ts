export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export type Appointment = {
  id: number;
  patient: string;
  service: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  status: AppointmentStatus;
};


export const appointments: Appointment[] = [
  { id: 1, patient: "Maya Haddad", service: "Cleaning", date: "2027-01-05", time: "10:00", status: "pending" },
  { id: 2, patient: "Karim Nassar", service: "Filling", date: "2027-01-05", time: "11:00", status: "confirmed" },
  { id: 3, patient: "Lea Khoury", service: "Whitening", date: "2027-01-05", time: "14:30", status: "pending" },
  { id: 4, patient: "Georges Saad", service: "Root Canal", date: "2027-01-06", time: "09:00", status: "confirmed" },
  { id: 5, patient: "Nour Fares", service: "Check-up", date: "2027-01-06", time: "10:00", status: "cancelled" },
  { id: 6, patient: "Rami Aoun", service: "Extraction", date: "2027-01-07", time: "12:00", status: "pending" },
];

// A slot is "taken" when another booking has the same date and time
// and is still active. Cancelled bookings free their slot.
export function isSlotTaken(date: string, time: string): boolean {
  return appointments.some(
    (appointment) =>
      appointment.date === date &&
      appointment.time === time &&
      appointment.status !== "cancelled"
  );
}
