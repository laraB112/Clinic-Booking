"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Appointment, AppointmentStatus } from "@/lib/appointments";

const statuses: AppointmentStatus[] = ["pending", "confirmed", "cancelled"];

const statusStyles: Record<AppointmentStatus, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-800",
  confirmed: "border-teal-200 bg-teal-50 text-teal-800",
  cancelled: "border-slate-200 bg-slate-100 text-slate-500",
};

const networkErrorMessage = "Something went wrong. Please check your connection and try again.";

const AppointmentsTable = ({ appointments }: { appointments: Appointment[] }) => {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleStatusChange = async (id: number, status: AppointmentStatus) => {
    setError("");

    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message);
        return;
      }

      router.refresh();
    } catch (err) {
      console.error("Failed to update appointment status:", err);
      setError(networkErrorMessage);
    }
  };

  const handleDelete = async (appointment: Appointment) => {
    if (!window.confirm(`Delete the appointment for ${appointment.patient}?`)) {
      return;
    }
    setError("");

    try {
      const res = await fetch(`/api/appointments/${appointment.id}`, { method: "DELETE" });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message);
        return;
      }

      router.refresh();
    } catch (err) {
      console.error("Failed to delete appointment:", err);
      setError(networkErrorMessage);
    }
  };

  return (
    <>
      {error && (
        <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {appointments.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                  No appointments yet.
                </td>
              </tr>
            )}

            {appointments.map((appointment) => (
              <tr key={appointment.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">{appointment.id}</td>
                <td className="px-4 py-3 font-medium text-slate-900">{appointment.patient}</td>
                <td className="px-4 py-3 text-slate-600">{appointment.service}</td>
                <td className="px-4 py-3 text-slate-600">{appointment.date}</td>
                <td className="px-4 py-3 text-slate-600">{appointment.time}</td>
                <td className="px-4 py-3">
                  <select
                    value={appointment.status}
                    onChange={(e) =>
                      handleStatusChange(appointment.id, e.target.value as AppointmentStatus)
                    }
                    className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusStyles[appointment.status]}`}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(appointment)}
                    className="rounded-full border border-red-200 px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AppointmentsTable;
