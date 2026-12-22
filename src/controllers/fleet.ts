import type { Request, Response, NextFunction } from "express";
import { createFleet, getAllfleet } from "../services/fleet.ts";
import { CreateFleetInput } from "../types/car.types.ts";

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

// Request<Params, ResponseBody, RequestBody, Query>
export const postFleet = async (req: Request<{}, {}, CreateFleetInput>, res: Response, next: NextFunction) => {
    try {
        const { name, plate, photo } = req.body

        if (
            typeof name !== "string" || !name.trim() ||
            typeof plate !== "string" || !plate.trim() ||
            (photo !== undefined && typeof photo !== "string")
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid fleet details"
            });
        }

        const fleet = await createFleet({
            name: name.trim(),
            plate: plate.trim(),
            photo
        })
        return res.status(201).json({
            status: "success",
            data: fleet
        })
    } catch (error) {
        next(error)

    }
}