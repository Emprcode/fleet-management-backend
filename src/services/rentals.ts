import { prisma } from "../lib/prisma.ts";
import type { RentalDetails } from "../types/rental.types.ts";

export const createRental = async (carId: string, details: RentalDetails, startDate: Date) => {
    return prisma.rental.create({ data: { carId, ...details, startDate } });
}

export const findRental = async (id: string) => {
    return prisma.rental.findUnique({ where: { id } });
}

export const updateRental = async (id: string, details: RentalDetails) => {
    return prisma.rental.update({ where: { id, endDate: null }, data: details });
}

export const returnRental = async (id: string) => {
    return prisma.rental.update({
        where: { id, endDate: null },
        data: { endDate: new Date() },
    });
}
