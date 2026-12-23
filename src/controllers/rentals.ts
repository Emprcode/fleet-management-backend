import type { Request, Response } from "express";
import * as rentals from "../services/rentals.ts";
import type { RentalDetails } from "../types/rental.types.ts";

const sydney = new Intl.DateTimeFormat("sv-SE", { timeZone: "Australia/Sydney" });

function readDetails(body: unknown, start: Date): RentalDetails | null {
    if (!body || typeof body !== "object" || Array.isArray(body)) return null;
    const { customerName = "", dueDate = "" } = body as Record<string, unknown>;
    if (typeof customerName !== "string" || customerName.trim().length > 80) return null;
    const renter = customerName.trim().replace(/\s+/g, " ");
    if (dueDate === "" || dueDate === null) return { renter, dueDate: null };
    if (typeof dueDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return null;

    const date = new Date(dueDate);
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== dueDate ||
        dueDate < sydney.format(start)) return null;
    return { renter, dueDate: date };
}

export const createRental = async (req: Request, res: Response) => {
    const carId = req.body?.carId;
    const start = new Date();
    const details = readDetails(req.body, start);
    if (typeof carId !== "string" || !carId.trim() || !details) {
        return res.status(400).json({ message: "Check the car, renter and due date." });
    }
    const data = await rentals.createRental(carId, details, start);
    return res.status(201).json({ status: "success", data });
}

export const updateRental = async (req: Request<{ id: string }>, res: Response) => {
    const rental = await rentals.findRental(req.params.id);
    if (!rental) return res.status(404).json({ message: "Rental not found." });
    const details = readDetails(req.body, rental.startDate);
    if (!details) return res.status(400).json({ message: "Check the renter and due date." });
    const data = await rentals.updateRental(rental.id, details);
    return res.json({ status: "success", data });
}

export const returnRental = async (req: Request<{ id: string }>, res: Response) => {
    const rental = await rentals.findRental(req.params.id);
    if (!rental) return res.status(404).json({ message: "Rental not found." });
    const data = await rentals.returnRental(rental.id);
    return res.json({ status: "success", data });
}
