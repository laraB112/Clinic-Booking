import { Suspense } from "react";
import { connection } from "next/server";
import type { Appointment } from "@/lib/appointments";
import AppointmentsTable from "../Components/AppointmentsTable";

// Server Component: runs on the server and gets the list from our own API.
const AppointmentsList = async () => {
  // Run on every visit, not at build time (no server is running during the build).
  await connection();

  // On the server, fetch needs a full URL, not just "/api/...".
  // APP_URL is set when deployed (e.g. https://your-site.com); locally it falls back to localhost.
  const baseUrl = process.env.APP_URL ?? "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/appointments`);
  const appointments: Appointment[] = await res.json();

  return <AppointmentsTable appointments={appointments} />;
};

const TableSkeleton = () => {
  return (
    <div className="mt-8 animate-pulse space-y-3 rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="h-4 w-1/3 rounded bg-slate-200" />
      <div className="h-4 rounded bg-slate-100" />
      <div className="h-4 rounded bg-slate-100" />
      <div className="h-4 rounded bg-slate-100" />
    </div>
  );
};

const AppointmentsPage = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Appointments</h1>
      <p className="mt-2 text-slate-600">
        View every booking, update its status or remove it.
      </p>

      <Suspense fallback={<TableSkeleton />}>
        <AppointmentsList />
      </Suspense>
    </section>
  );
};

export default AppointmentsPage;


