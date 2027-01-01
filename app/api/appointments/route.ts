import { connection } from "next/server";
import { appointments, isSlotTaken, type Appointment } from "@/lib/appointments";

export async function GET() {
    await connection();
    return Response.json(appointments);
}

export async function POST(req: Request) {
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

    if (typeof body.patient !== "string" ||  !/\p{L}/u.test(body.patient)) {
        return Response.json({ message: "patient is required" }, {
            status: 400
        });
    }

    if (typeof body.service !== "string" ||  !/\p{L}/u.test(body.service)) {
        return Response.json({
            message: "service is required"
        }, {
            status: 400
        });
    }

    if (typeof body.date !== "string" || !isValidDate(body.date)) {
        return Response.json(
            { message: "date is required and must be a real date in YYYY-MM-DD format" },
            { status: 400 }
        );
    }

    if (isPastDate(body.date)) {
        return Response.json(
            { message: `date cannot be in the past (today is ${getTodayLocalDate()})` },
            { status: 400 }
        );
    }

    if (typeof body.time !== "string" || !isValidTime(body.time)) {
        return Response.json(
            { message: "time is required and must be in 24-hour HH:MM format" },
            { status: 400 }
        );
    }

    if (isSlotTaken(body.date, body.time)) {
        return Response.json(
            { message: `The slot on ${body.date} at ${body.time} is already taken` },
            { status: 409 }
        );
    }

    const newAppointment: Appointment = {
        id: Math.max(0, ...appointments.map((appointment) => appointment.id)) + 1,
        patient: body.patient.trim(),
        service: body.service.trim(),
        date: body.date,
        time: body.time,
        status: "pending",
    };

    appointments.push(newAppointment);

    return Response.json(newAppointment, { status: 201 });
}

function isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const parsed = new Date(`${value}T00:00:00Z`);
    return !isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function getTodayLocalDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function isPastDate(value: string): boolean {
    return value < getTodayLocalDate();
}

function isValidTime(value: string): boolean {
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}
