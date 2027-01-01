import { Suspense } from "react";
import { connection } from "next/server";
import { appointments } from "@/lib/appointments";
import AppointmentsTable from "../Components/AppointmentsTable";

// Server Component: reads the appointments straight from lib/appointments.ts,
// so it needs no URL and works on any port.
const AppointmentsList = async () => {
  // Render on every visit, so the page always shows the latest data
  // instead of a copy frozen at build time.
  await connection();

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


