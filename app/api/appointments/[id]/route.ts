import { connection } from "next/server";
import { appointments, isSlotTaken } from "@/lib/appointments";

type Context = { params: Promise<{ id: string }> };

const allowedStatuses = ["pending", "confirmed", "cancelled"];

export async function GET(_req: Request, { params }: Context) {
    await connection();

    const { id } = await params;
    const index = findAppointmentIndex(id);
    if (index === -1) {
        return notFound(id);
    }
    return Response.json(appointments[index]);
}

export async function PATCH(req: Request, { params }: Context) {
    const { id } = await params;
    const index = findAppointmentIndex(id);
    if (index === -1) {
        return notFound(id);
    }
    const appointment = appointments[index];

    let body;
    try {
        body = await req.json();
    } catch {
        return Response.json(
            { message: "Invalid or empty request body" },
            { status: 400 }
        );
    }

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
        return Response.json(
            { message: "Request body must be a JSON object" },
            { status: 400 }
        );
    }

    if (!allowedStatuses.includes(body.status)) {
        return Response.json(
            { message: "status is required and must be pending, confirmed or cancelled" },
            { status: 400 }
        );
    }

    if (
        appointment.status === "cancelled" &&
        body.status !== "cancelled" &&
        isSlotTaken(appointment.date, appointment.time)
    ) {
        return Response.json(
            { message: `The slot on ${appointment.date} at ${appointment.time} is already taken` },
            { status: 409 }
        );
    }
    appointment.status = body.status;
    return Response.json(appointment);
}

export async function DELETE(_req: Request, { params }: Context) {
    const { id } = await params;
    const index = findAppointmentIndex(id);
    if (index === -1) {
        return notFound(id);
    }
    appointments.splice(index, 1);
    return new Response(null, { status: 204 });
}

function findAppointmentIndex(id: string): number {
    if (!/^\d+$/.test(id)) {
        return -1;
    }
    return appointments.findIndex((appointment) => appointment.id === Number(id));
}

function notFound(id: string) {
    return Response.json(
        { message: `Appointment ${id} not found` },
        { status: 404 }
    );
}
