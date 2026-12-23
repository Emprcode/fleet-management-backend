import type { Request, Response, NextFunction } from "express";
import { createFleet, getAllfleet, updateFleet, deleteFleet } from "../services/fleet.ts";
import type { CreateFleetInput } from "../types/car.types.ts";

export const getfleet = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const fleet = await getAllfleet()
        res.status(200).json({
            status: "success",
            message: "All fleet fetch successfully",
            data: fleet
        })
    } catch (error) {
        next(error)

    }
}

function readCar(body: unknown): CreateFleetInput | null {
    if (!body || typeof body !== "object") return null;
    const { name, plate, photo } = body as Partial<CreateFleetInput>;
    if (
        typeof name !== "string" || !name.trim() ||
        typeof plate !== "string" || !plate.trim() ||
        (photo !== undefined && typeof photo !== "string")
    ) return null;

    return { name: name.trim(), plate: plate.trim(), photo };
}

export const postFleet = async (req: Request, res: Response) => {
    const input = readCar(req.body);
    if (!input) {
        return res.status(400).json({ success: false, message: "Invalid fleet details" });
    }
    const fleet = await createFleet(input);
    return res.status(201).json({ status: "success", data: fleet });
};

export const putFleet = async (req: Request<{ id: string }>, res: Response) => {
    const input = readCar(req.body);
    if (!input) {
        return res.status(400).json({ success: false, message: "Invalid fleet details" });
    }
    try {
        const car = await updateFleet(req.params.id, input);
        return res.json({ status: "success", data: car });
    } catch (error) {
        if (error instanceof Error && "code" in error && error.code === "P2025") {
            return res.status(404).json({ success: false, message: "Car not found" });
        }
        throw error;
    }
};

export const removeFleet = async (req: Request<{ id: string }>, res: Response) => {
    try {
        await deleteFleet(req.params.id);
        return res.status(204).end();
    } catch (error) {
        if (error instanceof Error && "code" in error) {
            if (error.code === "P2025") {
                return res.status(404).json({ success: false, message: "Car not found" });
            }
            if (error.code === "P2003") {
                return res.status(409).json({
                    success: false,
                    message: "This car has rental records and cannot be deleted."
                });
            }
        }
        throw error;
    }
};
